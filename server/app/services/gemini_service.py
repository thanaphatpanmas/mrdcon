import google.generativeai as genai

from jinja2 import Template

from app.configs.app_config import app_config

genai.configure(api_key=app_config.GEMINI_API_KEY)


class GeminiService:
    def __init__(
        self,
        name: str,
        functions: list[str],
        components: list[str],
        prototype_image: bytes,
    ):
        self.name = name
        self.functions = functions
        self.components = components
        self.prototype_image = prototype_image
        self.model = genai.GenerativeModel(app_config.GEMINI_MODEL)
        self.prompt_template = app_config.PROMPT_TEMPLATE

    def build_prompt(self) -> str:
        with open(self.prompt_template, "r", encoding="utf-8") as f:
            template_str = f.read()

        template = Template(template_str)
        return template.render(
            name=self.name,
            functions=", ".join(self.functions),
            components=", ".join(self.components),
        )

    def _build_prompt(self) -> str:
        prompt = f"""
        {self.name}
        {', '.join(self.functions)}
        {', '.join(self.components)}
        """
        return prompt

    async def call_gemini(self):
        prompt = self.build_prompt()
        image_part = {
            "mime_type": "image/png",
            "data": self.prototype_image,
        }
        response = self.model.generate_content(
            contents=[{"role": "user", "parts": [prompt, image_part]}],
            generation_config={
                "temperature": 0.4,
                "top_p": 1,
                "top_k": 40,
                "max_output_tokens": 1024,
            },
            safety_settings=[
                {
                    "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
                    "threshold": "BLOCK_NONE",
                }
            ],
        )

        return response.text
