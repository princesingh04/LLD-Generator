import re

class MermaidBuilder:
    def _sanitize_class_name(self, name):
        """Clean class name to valid Mermaid identifier."""
        # Remove parenthetical suffixes like (Abstract), (Interface)
        name = re.sub(r'\s*\([^)]*\)', '', name)
        # Keep only alphanumeric and underscore
        name = re.sub(r'[^a-zA-Z0-9_]', '', name)
        return name if name else "UnknownClass"
    
    def _format_member(self, member_str):
        """Format a member (attribute or method) for Mermaid syntax."""
        # Replace generic brackets with tilde
        text = member_str.replace("<", "~").replace(">", "~")
        # Remove quotes and semicolons
        text = text.replace('"', '').replace("'", "").replace(';', '')
        # Replace pipe with 'or'
        text = text.replace('|', ' or ')
        
        # CRITICAL FIX: Remove colons EXCEPT for method return type syntax
        # Pattern: "- attrName: Type" should become "- attrName Type"
        # But keep patterns like "+method(): ReturnType" 
        # Strategy: Remove ": " that comes after a word (not after parentheses)
        text = re.sub(r'(\w)\:\s+', r'\1 ', text)
        
        # Remove any remaining problematic characters
        text = re.sub(r'[^\w\s\-\+\(\)\~\,\.]', '', text)
        return text.strip()
    
    def build(self, data):
        classes = data.get("classes", [])
        relationships = data.get("relationships", [])
        
        lines = ["classDiagram"]
        
        for cls in classes:
            original_name = cls.get("name", "UnknownClass")
            name = self._sanitize_class_name(original_name)
            
            lines.append(f"    class {name}")
            
            for attr in cls.get("attributes", []):
                formatted = self._format_member(attr)
                if formatted:
                    lines.append(f"    {name} : {formatted}")
                
            for method in cls.get("methods", []):
                formatted = self._format_member(method)
                if formatted:
                    lines.append(f"    {name} : {formatted}")
        
        for rel in relationships:
            src = self._sanitize_class_name(rel.get("from", ""))
            dst = self._sanitize_class_name(rel.get("to", ""))
            
            if not src or not dst:
                continue
                
            type_str = rel.get("type", "Association").lower()
            label = rel.get("label", "")
            
            # Map relationship types to mermaid arrows
            if "inheritance" in type_str or "extends" in type_str or "generalization" in type_str:
                arrow = "<|--"
            elif "composition" in type_str:
                arrow = "*--"
            elif "aggregation" in type_str:
                arrow = "o--"
            elif "dependency" in type_str or "uses" in type_str:
                arrow = "..>"
            elif "realization" in type_str or "implements" in type_str:
                arrow = "<|.."
            else:
                arrow = "-->"
            
            line = f"    {src} {arrow} {dst}"
            if label:
                # Clean label - only alphanumeric, space
                clean_label = re.sub(r'[^a-zA-Z0-9_ ]', '', label).strip()
                if clean_label:
                    line += f" : {clean_label}"
            lines.append(line)
            
        return "\n".join(lines)
