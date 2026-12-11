import { ICommon } from '../common/ICommon';

export declare namespace ISummary {
  /**
   * ### Sample Rendering
   *
   * ![image](https://user-images.githubusercontent.com/8033320/78027282-156e6100-7398-11ea-9afa-91fa95716d1e.png)
   *
   * @example https://github.com/uyu423/resume-nextjs/blob/master/payload/summary.ts
   */
  export interface Payload extends ICommon.Payload {
    /**
     * ### 자기소개 내용
     *
     * @description 요약 영역에 표시할 핵심 역량 및 성과 목록이다. `**텍스트**`로 감싼 부분은 굵게 표시된다.
     */
    highlights: string[];

    /**
     * ### 하단 싸인
     *
     * @description 그냥 있어보여서 추가해봤다.
     */

    /**
     * ### 마지막 업데이트 날짜
     *
     * @sample '2020-03-16',
     * @default `package.json` 의 latestUpdatedAt 을 가져온다.
     */
  }
}
