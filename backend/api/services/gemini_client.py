import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

class GeminiClient:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        genai.configure(api_key=self.api_key)
        self.model = genai.GenerativeModel('gemini-flash-latest')

    def generate_lld(self, problem_statement):
        prompt = f"""
        You are a helpful programming tutor teaching Low-Level Design (LLD) to beginners.
        
        Analyze the following problem statement and generate a class diagram structure.
        
        Return ONLY valid JSON with no markdown formatting. The JSON should have this structure:
        {{
            "classes": [
                {{
                    "name": "ClassName",
                    "attributes": ["- attributeName type"],
                    "methods": ["+ methodName()"]
                }}
            ],
            "relationships": [
                {{
                    "from": "ClassA",
                    "to": "ClassB",
                    "type": "Composition|Aggregation|Inheritance|Association",
                    "label": "has"
                }}
            ],
            "explanation": "A beginner-friendly explanation"
        }}
        
        IMPORTANT RULES for attributes and methods:
        - DO NOT use colons between name and type (use "- id int" NOT "- id: int")
        - DO NOT use generic syntax like List<T> (use "List~T~" instead)
        - Keep class names simple, no parentheses (use "Vehicle" NOT "Vehicle (Abstract)")
        
        For the explanation field:
        - Write as if explaining to someone new to programming
        - Use simple, everyday language and analogies
        - Explain WHY each class exists and what it represents in real life
        - Explain the relationships using simple terms like "contains", "is a type of", "uses"
        - Keep it under 150 words but make it easy to understand
        - Use bullet points if helpful
        
        Problem Statement:
        {problem_statement}
        """
        
        try:
            response = self.model.generate_content(prompt)
            text = response.text.strip()
            # Clean up response text if it contains markdown code blocks
            if text.startswith("```json"):
                text = text[7:]
            if text.startswith("```"):
                text = text[3:]
            if text.endswith("```"):
                text = text[:-3]
            
            return json.loads(text.strip())
        except Exception as e:
            print(f"Error generating LLD: {e}")
            raise e
