from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .services.gemini_client import GeminiClient
from .services.lld_parser import LLDParser
from .services.mermaid_builder import MermaidBuilder
from .services.cache_lookup import CacheLookup

class GenerateLLDView(APIView):
    def post(self, request):
        problem_statement = request.data.get("problem_statement")
        if not problem_statement:
            return Response({"error": "Problem statement is required"}, status=status.HTTP_400_BAD_REQUEST)

        # Check cache first
        try:
            cache = CacheLookup()
            cached = cache.search(problem_statement)
            
            if cached:
                print(f"CACHE HIT: {cached['title']}")
                return Response({
                    "mermaid_code": cached["mermaid_code"],
                    "explanation": cached["explanation"],
                    "source": "cached",
                    "problem_title": cached["title"]
                }, status=status.HTTP_200_OK)
        except Exception as e:
            print(f"Cache lookup error (falling back to API): {e}")

        # Fall back to Gemini API
        try:
            print("CACHE MISS: Calling Gemini API")
            gemini = GeminiClient()
            raw_data = gemini.generate_lld(problem_statement)
            
            parser = LLDParser()
            parsed_data = parser.parse(raw_data)
            
            builder = MermaidBuilder()
            mermaid_code = builder.build(parsed_data)
            
            return Response({
                "mermaid_code": mermaid_code,
                "explanation": parsed_data.get("explanation"),
                "source": "ai_generated",
                "raw_data": parsed_data
            }, status=status.HTTP_200_OK)

        except Exception as e:
            print(f"Error in GenerateLLDView: {e}")
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
