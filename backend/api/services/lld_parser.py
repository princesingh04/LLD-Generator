class LLDParser:
    def parse(self, data):
        if not isinstance(data, dict):
            raise ValueError("Invalid data format: Expected a dictionary")
        
        classes = data.get("classes", [])
        relationships = data.get("relationships", [])
        explanation = data.get("explanation", "")
        
        # Basic validation
        if not isinstance(classes, list):
            classes = []
        if not isinstance(relationships, list):
            relationships = []
        
        return {
            "classes": classes,
            "relationships": relationships,
            "explanation": explanation
        }
