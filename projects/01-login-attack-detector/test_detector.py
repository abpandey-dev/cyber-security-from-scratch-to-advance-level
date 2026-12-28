import unittest

from detector import DAY, EXPECTED, build_events, detect, load, score


def failures(count, gap, users=1):
    return [
        (DAY + i * gap, f"u{i % users}", "203.0.113.1", "IN", "failure")
        for i in range(count)
    ]


class DetectorTests(unittest.TestCase):
    def test_finds_planted_attacks_and_ignores_lookalikes(self):
        self.assertEqual(detect(load(build_events())), EXPECTED)

    def test_brute_force_threshold(self):
        self.assertFalse(detect(load(failures(9, 10)))["brute_force"])
        self.assertTrue(detect(load(failures(10, 10)))["brute_force"])

    def test_slow_failures_are_missed(self):
        # Known limit: one failure every 5 minutes stays under the threshold.
        self.assertFalse(detect(load(failures(50, 300)))["brute_force"])

    def test_spray_counts_accounts_not_failures(self):
        self.assertFalse(detect(load(failures(21, 10, users=7)))["password_spray"])
        self.assertTrue(detect(load(failures(8, 10, users=8)))["password_spray"])

    def test_travel_time_limit(self):
        def trip(seconds):
            return [
                (DAY, "u", "192.0.2.1", "IN", "success"),
                (DAY + seconds, "u", "192.0.2.2", "DE", "success"),
            ]
        self.assertTrue(detect(load(trip(7200)))["impossible_travel"])
        self.assertFalse(detect(load(trip(7201)))["impossible_travel"])

    def test_no_events_gives_no_alerts(self):
        self.assertFalse(any(detect(load([])).values()))

    def test_score(self):
        self.assertEqual(score({"a", "b"}, {"a", "c"}), (0.5, 0.5))
        self.assertEqual(score(set(), {"a"}), (None, 0.0))


if __name__ == "__main__":
    unittest.main()
