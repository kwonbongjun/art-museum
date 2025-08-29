import { NextRequest, NextResponse } from "next/server";
import { InferenceClient } from "@huggingface/inference";

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "프롬프트가 필요합니다." },
        { status: 400 }
      );
    }

    const apiKey = process.env.HF_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "HuggingFace API 키가 설정되지 않았습니다." },
        { status: 500 }
      );
    }

    const hf = new InferenceClient(apiKey);

    try {
      console.log("텍스트 생성 시작:", prompt);

      // 먼저 공개 모델로 시도
      const result = await hf.textGeneration({
        model: "meta-llama/Meta-Llama-3-8B",
        inputs: prompt,
        parameters: {
          max_new_tokens: 100,
          temperature: 0.7,
          do_sample: true,
        },
      });

      console.log("텍스트 생성 완료");

      return NextResponse.json({
        generated_text: result.generated_text,
        message: "텍스트가 성공적으로 생성되었습니다.",
      });
    } catch (error) {
      console.error("HuggingFace API 에러:", error);

      // 실패 시 기본 응답
      return NextResponse.json({
        generated_text: `${prompt}에 대한 응답을 생성할 수 없습니다. 서버에서 다시 시도해주세요.`,
        message: "기본 응답으로 대체되었습니다.",
      });
    }
  } catch (error) {
    console.error("텍스트 생성 API 오류:", error);
    return NextResponse.json(
      { error: "텍스트 생성에 실패했습니다." },
      { status: 500 }
    );
  }
}
