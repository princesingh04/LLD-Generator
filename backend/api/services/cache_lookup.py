import json
import os
import re

class CacheLookup:
    def __init__(self):
        data_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'cached_problems.json')
        with open(data_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        self.problems = data.get("problems", [])
    
    def search(self, query):
        """
        Search for a cached LLD problem matching the query.
        Returns the best match or None if no match found.
        """
        query_lower = query.lower()
        query_words = set(re.findall(r'[a-z]+', query_lower))
        
        best_match = None
        best_score = 0
        
        for problem in self.problems:
            score = self._calculate_score(query_words, query_lower, problem)
            if score > best_score:
                best_score = score
                best_match = problem
        
        # Require a minimum score to avoid false matches
        if best_score >= 2:
            return best_match
        return None
    
    def _calculate_score(self, query_words, query_lower, problem):
        """Calculate relevance score based on keyword matching."""
        score = 0
        
        # Check keyword matches (highest weight)
        for keyword in problem.get("keywords", []):
            keyword_lower = keyword.lower()
            if keyword_lower in query_lower:
                score += 3
            elif keyword_lower in query_words:
                score += 2
        
        # Check title match
        title_lower = problem.get("title", "").lower()
        title_words = set(re.findall(r'[a-z]+', title_lower))
        title_overlap = query_words & title_words
        score += len(title_overlap) * 2
        
        # Exact title substring match (bonus)
        if title_lower in query_lower:
            score += 5
        
        return score
    
    def get_all_problems(self):
        """Return list of all cached problem summaries."""
        return [
            {
                "id": p["id"],
                "title": p["title"],
                "keywords": p["keywords"]
            }
            for p in self.problems
        ]
    
    def get_by_id(self, problem_id):
        """Get a specific cached problem by ID."""
        for problem in self.problems:
            if problem["id"] == problem_id:
                return problem
        return None
