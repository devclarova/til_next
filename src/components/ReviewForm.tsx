"use client";

import style from "@/components/ReviewForm.module.css";
import { createReviewAction } from "@/actions/create-review-action";
import { useActionState, useEffect } from "react";

export default function ReviewForm() {
  // 리액트 19버전에서 추가됨: Server Action의 매개변수 변화
  // state: 리턴값
  // formAction: 연결한 Server Action
  // isPending: 네트워크에서 진행 중인 상태
  const [state, formAction, isPending] = useActionState(
    createReviewAction,
    null
  );
  // state가 바뀔 때마다 체크함
  useEffect(() => {
    if (state && !state.message) {
      alert(state.message);
    }
  }, [state]);

  // 서버 액션이 진행 중...
  if (isPending) {
    // return <div>서버 액션 진행 중...</div>;
  }
  // 서버 액션의 결과가 status가 false라면
  if (state?.status === false) {
    return <div>{state.message}</div>;
  }

  return (
    <div className={style.add_container}>
      <h3>리뷰 추가하기 </h3>
      <form action={formAction} className={style.form_container}>
        <input type="hidden" name="id" value={500} readOnly />
        <div className={style.input_container}>
          <input
            type="text"
            name="title"
            placeholder="상품명"
            required
            defaultValue={"test product"}
            disabled={isPending}
          />
          <input
            type="text"
            name="price"
            placeholder="가격"
            required
            defaultValue={"13.5"}
            disabled={isPending}
          />
        </div>
        <textarea
          name="description"
          placeholder="설명"
          required
          defaultValue={"lorem..."}
          disabled={isPending}
        />
        <div className={style.input_container}>
          <input
            type="text"
            name="image"
            placeholder="이미지"
            required
            defaultValue={"https://i.pravatar.cc"}
            disabled={isPending}
          />
          <input
            type="text"
            name="category"
            placeholder="카테고리"
            required
            defaultValue={"category"}
            disabled={isPending}
          />
        </div>
        <button disabled={isPending} type="submit">
          {isPending ? "등록 중..." : "작성하기"}
        </button>
      </form>
    </div>
  );
}
