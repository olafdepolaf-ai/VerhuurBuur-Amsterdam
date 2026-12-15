import unittest
from xml.etree import ElementTree as ET

from scripts.build_statistics import address_history, address_key, five_year_points


class AddressHistoryTests(unittest.TestCase):
    def test_only_latest_cohort_and_trailing_streak(self):
        result = address_history({
            "gap": {2022, 2024, 2025, 2026},
            "old": {2024, 2025},
            "new": {2021, 2026},
            "all": set(range(2021, 2027)),
        }, 2026)
        self.assertEqual(result["total"], [1, 0, 0, 1, 1])
        self.assertEqual(result["consecutive"], [1, 0, 1, 0, 1])

    def test_map_requires_all_five_years_and_location(self):
        all_years = set(range(2022, 2027))
        publications = {"a": all_years, "b": all_years, "gap": all_years - {2024}, "missing": all_years}
        latest = {key: (2026, key, (4.9, 52.3)) for key in ["a", "b", "gap"]}
        points = five_year_points(publications, latest, 2026)
        self.assertEqual(points, [{"address": key, "lat": 52.3, "lng": 4.9} for key in ["a", "b"]])

    def test_address_suffix_and_fallback(self):
        def key(address, summary=""):
            record = ET.Element("record")
            ET.SubElement(record, "title").text = "Besluit vakantieverhuur vergunning Verleend " + address
            ET.SubElement(record, "abstract").text = summary
            return address_key(record)

        self.assertEqual(key("Voorbeeldweg 10 H"), key("voorbeeldweg 10-H"))
        self.assertEqual(key("", "Verleend op het adres Voorbeeldweg 10 H"), key("Voorbeeldweg 10-H"))
        self.assertNotEqual(key("Voorbeeldweg 10-2A"), key("Voorbeeldweg 10-2B"))
        self.assertIsNone(key("Voorbeeldweg 10 en Voorbeeldweg 12"))
        self.assertIsNone(key("123456789"))
