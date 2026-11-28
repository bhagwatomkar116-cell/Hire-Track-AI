import json
from pathlib import Path
from typing import Dict, Set


class SkillTaxonomy:
    def __init__(self, taxonomy_path: str = None):
        if taxonomy_path is None:
            taxonomy_path = Path(__file__).parent.parent / "seed" / "skill_taxonomy.json"
        with open(taxonomy_path, "r") as f:
            self._raw: Dict = json.load(f)
        self._alias_to_canonical: Dict[str, str] = {}
        self._canonical_skills: Set[str] = set()
        self._build_maps()

    def _build_maps(self):
        for canonical_key, data in self._raw.items():
            canonical = data["canonical"]
            self._canonical_skills.add(canonical.lower())
            self._alias_to_canonical[canonical.lower()] = canonical
            for alias in data.get("aliases", []):
                self._alias_to_canonical[alias.lower().strip()] = canonical

    def normalize(self, skill: str) -> str:
        """Normalize a skill string to its canonical form."""
        normalized = skill.lower().strip()
        return self._alias_to_canonical.get(normalized, skill.strip())

    def normalize_set(self, skills: Set[str]) -> Set[str]:
        """Normalize a set of skills."""
        return {self.normalize(s) for s in skills}

    def is_known(self, skill: str) -> bool:
        """Check if a skill is in the taxonomy (canonical or alias)."""
        return skill.lower().strip() in self._alias_to_canonical

    @property
    def canonical_skills(self) -> Set[str]:
        return self._canonical_skills.copy()

    @property
    def all_aliases(self) -> Set[str]:
        return set(self._alias_to_canonical.keys())


_taxonomy_instance: SkillTaxonomy = None


def get_taxonomy() -> SkillTaxonomy:
    global _taxonomy_instance
    if _taxonomy_instance is None:
        _taxonomy_instance = SkillTaxonomy()
    return _taxonomy_instance