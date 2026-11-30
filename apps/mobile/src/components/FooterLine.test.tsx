import { footerPaddingBottom } from './FooterLine';

describe('footerPaddingBottom', () => {
  it('Android는 줄을 내비게이션 여백 바로 위에 둔다(제스처 핸들·3버튼과 겹치지 않음, 이슈 #4)', () => {
    expect(footerPaddingBottom('android', 24)).toBe(24);
    expect(footerPaddingBottom('android', 48)).toBe(48);
  });

  it('iOS는 줄을 홈 인디케이터 여백 위쪽에 겹쳐 둔다', () => {
    expect(footerPaddingBottom('ios', 34)).toBe(34 - 16);
  });

  it('iOS에서 여백이 줄보다 작으면 0으로 둔다', () => {
    expect(footerPaddingBottom('ios', 0)).toBe(0);
  });
});
