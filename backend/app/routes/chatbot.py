from fastapi import APIRouter

router = APIRouter()

responses = {
    "hello": "Hello 👋 I am Crime Help Assistant. How can I help you?",
    "theft": "You should report theft at nearest police station or dial 100.",
    "cyber": "Cyber crime can be reported at https://cybercrime.gov.in",
    "murder": "This is a serious crime. Contact emergency services immediately.",
    "kidnap": "Please call police emergency number 100 immediately.",
    "help": "You can enter incident details in prediction form.",
    "report": "You can file FIR at nearest police station.",
    "thanks": "Glad to help 😊",
}

@router.get("/")
def chatbot(query: str):
    query = query.lower()
    for key in responses:
        if key in query:
            return {"response": responses[key]}
    return {"response": "Sorry, I couldn't understand. Please ask about crime help."}
