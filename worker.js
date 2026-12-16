export default {
  async fetch(request, env) {

    const tips = [
      "Study for 25 minutes and take a 5-minute break.",
      "Revise your notes before sleeping.",
      "Practice coding every day.",
      "Set small goals for each study session.",
      "Avoid distractions while studying.",
      "Take short breaks to improve concentration.",
      "Learn one new concept every day."
    ];

    const randomTip = tips[
      Math.floor(Math.random() * tips.length)
    ];

    const response = {
      app: env.APP_NAME,
      message: "Your daily study tip",
      tip: randomTip
    };

    return new Response(
      JSON.stringify(response, null, 2),
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
};
