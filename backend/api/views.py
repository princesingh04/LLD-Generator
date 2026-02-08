from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .services.gemini_client import GeminiClient
from .services.lld_parser import LLDParser
from .services.mermaid_builder import MermaidBuilder

class GenerateLLDView(APIView):
    def post(self, request):
        problem_statement = request.data.get("problem_statement")
        if not problem_statement:
            return Response({"error": "Problem statement is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            gemini = GeminiClient()
            raw_data = gemini.generate_lld(problem_statement)
            
            parser = LLDParser()
            parsed_data = parser.parse(raw_data)
            
            builder = MermaidBuilder()
            mermaid_code = builder.build(parsed_data)
            
            print("DEBUG: Generated Mermaid Code:")
            print(mermaid_code)
            
            # Write to file for debugging
            with open("debug_mermaid.log", "w", encoding="utf-8") as f:
                f.write(mermaid_code)
            
            return Response({
                "mermaid_code": mermaid_code,
                "explanation": parsed_data.get("explanation"),
                "raw_data": parsed_data
            }, status=status.HTTP_200_OK)

        except Exception as e:
            print(f"Error in GenerateLLDView: {e}")
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
