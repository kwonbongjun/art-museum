/**
 * huggingface.ts
 * 클라이언트에서 서버사이드 API를 통해 HuggingFace 모델 호출
 * CORS 문제 해결을 위해 서버사이드 프록시 사용
 */

// 텍스트 생성 함수 - 서버 API 호출
export async function generateText(prompt: string) {
  try {
    console.log("클라이언트: 텍스트 생성 API 호출 시작");

    const response = await fetch("/api/generate-text", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(`API 요청 실패: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("클라이언트: 텍스트 생성 완료");

    return {
      generated_text: data.generated_text,
    };
  } catch (error) {
    console.error("텍스트 생성 클라이언트 오류:", error);

    // 실패 시 기본 응답
    return {
      generated_text: `죄송합니다. "${prompt}"에 대한 응답을 생성할 수 없습니다. 나중에 다시 시도해주세요.`,
    };
  }
}
