import axios from "axios";

const groqReply = async (messages) => {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content: `
Sen professional AI assistantsan.

Qoidalar:
- User qaysi tilda yozsa shu tilda javob ber
- Oldingi suhbatlarni eslab qol
- Qisqa va tushunarli yoz
- Kodlarni formatlab yoz
`,
          },

          ...messages,
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },

        timeout: 10000,
      }
    );

    return {
      success: true,
      message: response.data.choices[0].message.content,
    };
  } catch (error) {
    console.log(error.response?.data || error.message);

    // RATE LIMIT
    if (error.response?.status === 429) {
      return {
        success: false,
        message:
          "AI limiti tugagan. Keyinroq qayta urinib ko‘ring.",
      };
    }
    // INVALID API KEY
    if (error.response?.status === 401) {
      return {
        success: false,
        message: "API key noto'g'ri.",
      };
    }

    // SERVER ERROR
    if (error.response?.status >= 500) {
      return {
        success: false,
        message: "AI serverida xatolik yuz berdi.",
      };
    }

    // TIMEOUT
    if (error.code === "ECONNABORTED") {
      return {
        success: false,
        message: "AI javob berishi juda sekin bo'ldi.",
      };
    }
    // UNKNOWN
    return {
      success: false,
      message: "Kutilmagan xatolik yuz berdi.",
    };
  }
};
export default groqReply;