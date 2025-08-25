// 이벤트 관련 타입 정의
export interface EventParticipation {
  id: string;
  reviewId: string;
  participantName: string;
  participantPhone: string;
  prize: string;
  participatedAt: Date;
  status: 'participated' | 'coupon_sent' | 'completed';
}

// 리뷰 관련 타입 정의
export interface Review {
  id: string;
  participantPhone: string;
  participantName: string;
  reviewImage: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedAt?: Date;
  approvedBy?: string;
}

// 상품 관련 타입 정의
export interface Prize {
  id: string;
  name: string;
  rank: number;
  quantity: number;
  remaining: number;
  description: string;
  giftShowProductId?: string;
}

// 참여자 관련 타입 정의
export interface Participant {
  id: string;
  name: string;
  phone: string;
  participations: EventParticipation[];
  createdAt: Date;
}

// 이벤트 상태 타입 정의
export type EventStatus = 'new' | 'participating' | 'completed' | 'already_participated';

// 애니메이션 단계 타입 정의
export type AnimationStep = 
  | 'idle'           // 대기 상태
  | 'box_open'       // 박스 열림
  | 'items_floating' // 상품들 둥둥 떠있음
  | 'items_entering' // 상품들이 박스로 들어감
  | 'box_closing'    // 뚜껑 닫힘
  | 'magic_wand'     // 요술봉 터치
  | 'sparkles'       // 별빛 효과
  | 'box_shrinking'  // 박스 움추려들기
  | 'explosion'      // 폭발 효과
  | 'final_prize';   // 최종 당첨 상품

// 기프티쇼 관련 타입 정의
export interface GiftShowData {
  name: string;
  phone: string;
  couponCode?: string;
  sentAt?: Date;
  status: 'pending' | 'sent' | 'failed';
}
