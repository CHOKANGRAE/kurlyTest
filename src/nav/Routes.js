import MB_0100 from '../pages/MB/01/MB_0100';
import MB_0101 from '../pages/MB/01/MB_0101';
import MB_0102 from '../pages/MB/01/MB_0102';
import MB_0103 from '../pages/MB/01/MB_0103';
import BO_0200 from '../pages/BO/02/BO_0200';
import BO_0201 from '../pages/BO/02/BO_0201';
import BO_0202 from '../pages/BO/02/BO_0202';
import BO_0203 from '../pages/BO/02/BO_0203';
import BD_0100 from '../pages/BD/01/BD_0100';
import BD_0101 from '../pages/BD/01/BD_0101';
import BD_0103 from '../pages/BD/01/BD_0103';
import BD_0200 from '../pages/BD/02/BD_0200';
import BD_0204 from '../pages/BD/02/BD_0204';
import BD_0300 from '../pages/BD/03/BD_0300';
import BD_0400 from '../pages/BD/04/BD_0400';
import BD_0500 from '../pages/BD/05/BD_0500';
import BD_0502 from '../pages/BD/05/BD_0502';
import BD_0503 from '../pages/BD/05/BD_0503';
import BD_0504 from '../pages/BD/05/BD_0504';
import BD_0600 from '../pages/BD/06/BD_0600';
import BD_0602 from '../pages/BD/06/BD_0602';
import BD_0606 from '../pages/BD/06/BD_0606';
import BD_0700 from '../pages/BD/07/BD_0700';
import BD_0800 from '../pages/BD/08/BD_0800';
import SL_0100 from '../pages/SL/01/SL_0100';
import SL_0103 from '../pages/SL/01/SL_0103';
import SL_0104 from '../pages/SL/01/SL_0104';
import SL_0200 from '../pages/SL/02/SL_0200';
import SL_0202 from '../pages/SL/02/SL_0202';
import SL_0204 from '../pages/SL/02/SL_0204';
import SL_0206 from '../pages/SL/02/SL_0206';
import SL_0207 from '../pages/SL/02/SL_0207';
import SL_0208 from '../pages/SL/02/SL_0208';
import SL_0300 from '../pages/SL/03/SL_0300';
import SL_0302 from '../pages/SL/03/SL_0302';
import SL_0304 from '../pages/SL/03/SL_0304';
import SL_0306 from '../pages/SL/03/SL_0306';
import SL_0307 from '../pages/SL/03/SL_0307';
import SL_0401 from '../pages/SL/04/SL_0401';
import CO_0100 from '../pages/CO/01/CO_0100';
import CO_0103 from '../pages/CO/01/CO_0103';
import SY_0100 from '../pages/SY/01/SY_0100';
import SY_0101 from '../pages/SY/01/SY_0101';
import SY_0102 from '../pages/SY/01/SY_0102';
import SY_0103 from '../pages/SY/01/SY_0103';
import SY_0104 from '../pages/SY/01/SY_0104';
import SY_0105 from '../pages/SY/01/SY_0105';
import SY_0106 from '../pages/SY/01/SY_0106';
import SY_0107 from '../pages/SY/01/SY_0107';
import SY_0108 from '../pages/SY/01/SY_0108';
import SY_0109 from '../pages/SY/01/SY_0109';
import SY_0010 from '../pages/SY/01/SY_0010';

export const Types = {
  C: 'C', // 화면(메뉴)
  O: 'O', // 새창(윈도우 팝업)
  L: 'L', // 레이어 팝업
  T: 'T', // 탭
  K: 'K', // 링크
  P: 'P', // 프린트
  N: 'N', // 화면없음(기능)
};

export const Routes = [
  {
    key: 'MB_0100',
    title: '로그인',
    description: 'B/O 메인, 로그인 후 채 권정산 > 채권 거래대사 이동',
    component: MB_0100,
    type: Types.C,
    public: true,
    default: true,
  },
  {
    key: 'MB_0101',
    title: '아이디 찾기',
    description: '',
    component: MB_0101,
    type: Types.C,
    public: true,
  },
  {
    key: 'MB_0102',
    title: '비밀번호 찾기',
    description: '',
    component: MB_0102,
    type: Types.C,
    public: true,
  },
  {
    key: 'MB_0103',
    title: '비밀번호 변경',
    description: '',
    component: MB_0103,
    type: Types.C,
    public: true,
  },
  {
    key: 'BO_0200',
    title: (name) => `${name}_작업 이력 상세내역`,
    description: '공통으로 사용, 버튼 명 「작업이력보기」',
    component: BO_0200,
    type: Types.O,
  },
  {
    key: 'BO_0201',
    title: '다운로드 컨펌창',
    description: "「엑셀다운로드」 버튼 클릭 및 '건수', '합계' 클릭 시 호출",
    component: BO_0201,
    type: Types.L,
  },
  {
    key: 'BO_0202',
    title: '공통 컨펌창',
    description: '',
    component: BO_0202,
    type: Types.L,
  },
  {
    key: 'BO_0203',
    title: '공통 확인창',
    description: '',
    component: BO_0203,
    type: Types.L,
  },
  {
    key: 'BD_0100',
    title: '채권 거래대사',
    description: '',
    component: BD_0100,
    type: Types.C,
    default: true,
  },
  {
    key: 'BD_0101',
    title: (name) => `${name}_채권 거래대사 불 일치내역`,
    description: '',
    component: BD_0101,
    type: Types.O,
  },
  // {
  //   key: 'BD_0102',
  //   title: '',
  //   description: '거래대사 불일채 상세내 역 「엑셀다운로드」',
  //   component: BD_0102,
  //   type: Types.N,
  // },
  {
    key: 'BD_0103',
    title: '채권 거래대사 작업 이력조회',
    description: '디자인/퍼블은 한번만 작업 후 공통 [BO_0200] 사용',
    component: BD_0103,
    type: Types.O,
  },
  {
    key: 'BD_0200',
    title: '일채권 예정마감',
    description: '',
    component: BD_0200,
    type: Types.C,
  },
  // {
  //   key: 'BD_0201',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0201,
  //   type: Types.N,
  // },
  // {
  //   key: 'BD_0202',
  //   title: '',
  //   description: "결제사 '건수' 선택 시 다 운로드",
  //   component: BD_0202,
  //   type: Types.N,
  // },
  // {
  //   key: 'BD_0203',
  //   title: '',
  //   description: "결제사 > 결제수단 '건 수' 선택 시 다운로드",
  //   component: BD_0203,
  //   type: Types.N,
  // },
  {
    key: 'BD_0204',
    title: '일채권 예정마 감 작업 이력조 회',
    description: '디자인/퍼블은 한번만 작업 후 공통 [BO_0200] 사용',
    component: BD_0204,
    type: Types.O,
  },
  {
    key: 'BD_0300',
    title: '정산대사 건별 내역조회',
    description: '',
    component: BD_0300,
    type: Types.C,
  },
  // {
  //   key: 'BD_0301',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0301,
  //   type: Types.N,
  // },
  {
    key: 'BD_0400',
    title: '정산대사 수수료 내역조회',
    description: '',
    component: BD_0400,
    type: Types.C,
  },
  // {
  //   key: 'BD_0401',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0401,
  //   type: Types.N,
  // },
  {
    key: 'BD_0500',
    title: '일채권 확정마감',
    description: '',
    component: BD_0500,
    type: Types.C,
  },
  // {
  //   key: 'BD_0501',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0501,
  //   type: Types.N,
  // },
  {
    key: 'BD_0502',
    title: '입금내역조회',
    description: '확정금액 불일치 시 이 후 「보정하기」버튼을 통 해 보정',
    component: BD_0502,
    type: Types.O,
  },
  {
    key: 'BD_0503',
    title: '입금금액 불일 치 금액보정',
    description: '',
    component: BD_0503,
    type: Types.O,
  },
  {
    key: 'BD_0504',
    title: '일채권 확정마감 작업 이력조회',
    description: '',
    component: BD_0504,
    type: Types.O,
  },
  {
    key: 'BD_0600',
    title: '월채권 마감',
    description: '',
    component: BD_0600,
    type: Types.C,
  },
  // {
  //   key: 'BD_0601',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0601,
  //   type: Types.N,
  // },
  {
    key: 'BD_0602',
    title: (name) => `일별 ${name} 예정마감 내역`,
    description: "'거래월' 선택 시 예정 마감 내역보기 새창 호출",
    component: BD_0602,
    type: Types.O,
  },
  // {
  //   key: 'BD_0603',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0603,
  //   type: Types.N,
  // },
  // {
  //   key: 'BD_0604',
  //   title: '',
  //   description: "결제사 '건수' 선택 시 다 운로드",
  //   component: BD_0604,
  //   type: Types.N,
  // },
  // {
  //   key: 'BD_0605',
  //   title: '',
  //   description: "결제사 > 결제수단 '건 수' 선택 시 다운로드",
  //   component: BD_0605,
  //   type: Types.N,
  // },
  {
    key: 'BD_0606',
    title: '월채권 마감 작 업 이력조회',
    description: '디자인/퍼블은 한번만 작업 후 공통 [BO_0200] 사용',
    component: BD_0606,
    type: Types.O,
  },
  {
    key: 'BD_0700',
    title: '거래대사 내역조회',
    description: '',
    component: BD_0700,
    type: Types.C,
  },
  // {
  //   key: 'BD_0701',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0701,
  //   type: Types.N,
  // },
  {
    key: 'BD_0800',
    title: '일채권 확정마감',
    description: '',
    component: BD_0800,
    type: Types.C,
  },
  // {
  //   key: 'BD_0801',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: BD_0801,
  //   type: Types.N,
  // },
  {
    key: 'SL_0100',
    title: '일매출대사',
    description: '',
    component: SL_0100,
    type: Types.C,
  },
  // {
  //   key: 'SL_0101',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: SL_0101,
  //   type: Types.N,
  // },
  // {
  //   key: 'SL_0102',
  //   title: '',
  //   description: '일매출대사 raw DB 「엑 셀다운로드」 (버튼)',
  //   component: SL_0102,
  //   type: Types.N,
  // },
  {
    key: 'SL_0103',
    title: (name) => `${name}_일매출대사 불일치 내역`,
    description: '',
    component: SL_0103,
    type: Types.O,
  },
  {
    key: 'SL_0104',
    title: '일매출대사 작 업 이력조회',
    description: '디자인/퍼블은 한번만 작업 후 공통 [BO_0200] 사용',
    component: SL_0104,
    type: Types.O,
  },
  {
    key: 'SL_0200',
    title: '일매출마감',
    description: '',
    component: SL_0200,
    type: Types.C,
  },
  // {
  //   key: 'SL_0201',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: SL_0201,
  //   type: Types.N,
  // },
  {
    key: 'SL_0202',
    title: (name) => `${name}_일매출마감 결제사별 상세내역`,
    description: "결제금액 '금액' 클릭 시 새창 호출",
    component: SL_0202,
    type: Types.O,
  },
  // {
  //   key: 'SL_0203',
  //   title: '',
  //   description:
  //     '$정산구분명$_일매출 마감 결제사별 상세내 역 새창에서 「엑셀다운 로드」',
  //   component: SL_0203,
  //   type: Types.N,
  // },
  {
    key: 'SL_0204',
    title: (name) => `${name}_일매출마감 상세 내역`,
    description: "일매출마감금액 '금액' 클릭 시 새창 호출",
    component: SL_0204,
    type: Types.O,
  },
  // {
  //   key: 'SL_0205',
  //   title: '',
  //   description: '$정산구분명$_일매출 마감 상세내역 새창에 서 「엑셀다운로드」',
  //   component: SL_0205,
  //   type: Types.N,
  // },
  {
    key: 'SL_0206',
    title: '주문번호별 상품 상세내역',
    description: "일매출마감 상세화면 새 창에서 '주문번호'클릭 시 호출",
    component: SL_0206,
    type: Types.O,
  },
  {
    key: 'SL_0207',
    title: '거래번호별 상품 상세내역',
    description: "일매출마감 상세화면 새 창에서 '거래번호'클릭 시 호출",
    component: SL_0207,
    type: Types.O,
  },
  {
    key: 'SL_0208',
    title: '일매출마감 작 업 이력조회',
    description: '디자인/퍼블은 한번만 작업 후 공통 [BO_0200] 사용',
    component: SL_0208,
    type: Types.O,
  },
  {
    key: 'SL_0300',
    title: '월매출마감',
    description: '',
    component: SL_0300,
    type: Types.C,
  },
  // {
  //   key: 'SL_0301',
  //   title: '',
  //   description: '「엑셀다운로드」 (버튼)',
  //   component: SL_0301,
  //   type: Types.N,
  // },
  {
    key: 'SL_0302',
    title: (name) => `${name}_월매출마감 결제 사별 상세내역`,
    description: "결제금액 '금액' 클릭 시 새창 호출",
    component: SL_0302,
    type: Types.O,
  },
  // {
  //   key: 'SL_0303',
  //   title: '',
  //   description:
  //     '$정산구분명$_월매출 03 03 마감 결제사별 상세내역 새창에서 「엑셀다운로드」',
  //   component: SL_0303,
  //   type: Types.N,
  // },
  {
    key: 'SL_0304',
    title: (name) => `${name}_월매출마감 상세 내역`,
    description: "월매출마감금액 '금액' 03 04 클릭 시 새창 호출",
    component: SL_0304,
    type: Types.O,
  },
  // {
  //   key: 'SL_0305',
  //   description:
  //     '$정산구분명$_월매출 03 05 마감 상세내역 새창에서 「엑셀다운로드」',
  //   component: SL_0305,
  //   type: Types.N,
  // },
  {
    key: 'SL_0306',
    title: '매출 월마감 메모',
    description: "월매출마감 화면 '메모'컬럼 「상세보기」",
    component: SL_0306,
    type: Types.O,
  },
  {
    key: 'SL_0307',
    title: '월매출마감 작업 이력조회',
    description: '디자인/퍼블은 한번만 03 07 작업 후 공통[BO_0200] 사용',
    component: SL_0307,
    type: Types.O,
  },
  {
    key: 'SL_0401',
    title: '일대사 내역조회',
    description: '일매출대사 일자별 불일치내역',
    component: SL_0401,
    type: Types.C,
  },
  // {
  //   key: 'SL_0402',
  //   title: '',
  //   description: '',
  //   component: SL_0402,
  //   type: Types.N,
  // },
  {
    key: 'CO_0100',
    title: '적립금 내역조회',
    description: '',
    component: CO_0100,
    type: Types.C,
  },
  // {
  //   key: 'CO_0101',
  //   title: '',
  //   description: '적립금 내역조회 화면 csv 다운로드',
  //   component: CO_0101,
  //   type: Types.N,
  // },
  // {
  //   key: 'CO_0102',
  //   title: '',
  //   description: "'합산잔액'클릭 시 다운로드",
  //   component: CO_0102,
  //   type: Types.N,
  // },
  {
    key: 'CO_0103',
    title: '쿠폰 내역조회',
    description: '',
    component: CO_0103,
    type: Types.C,
  },
  // {
  //   key: 'CO_0104',
  //   title: '',
  //   description: '쿠폰 내역조회 화면 csv 다운로드',
  //   component: CO_0104,
  //   type: Types.N,
  // },
  // {
  //   key: 'CO_0105',
  //   title: '',
  //   description: 'raw DB 다운로드 쿠폰 01 05 ID기준 「엑셀다운로드」',
  //   component: CO_0105,
  //   type: Types.N,
  // },
  // {
  //   key: 'CO_0106',
  //   title: '',
  //   description:
  //     'raw DB 다운로드, 상품 정보 포함 「엑셀다운로드」 컬럼값 개발 확인 중',
  //   component: CO_0106,
  //   type: Types.N,
  // },
  {
    key: 'SY_0100',
    title: '계정관리',
    description: '',
    component: SY_0100,
    type: Types.C,
  },
  {
    key: 'SY_0101',
    title: '신규 사용자 등록',
    description: '',
    component: SY_0101,
    type: Types.C,
  },
  {
    key: 'SY_0102',
    title: '사용자 정보 변경 관리자',
    description: '',
    component: SY_0102,
    type: Types.C,
  },
  {
    key: 'SY_0103',
    title: '권한그룹 등록/변경',
    description: '',
    component: SY_0103,
    type: Types.O,
  },
  {
    key: 'SY_0104',
    title: '사용자 정보 변경',
    description: '',
    component: SY_0104,
    type: Types.C,
  },
  {
    key: 'SY_0105',
    title: '권한그룹관리',
    description: '백오피스 사용자 화면 01 05 별 접근권한 관리 (쓰기/읽기/관리)',
    component: SY_0105,
    type: Types.C,
  },
  {
    key: 'SY_0106',
    title: '권한그룹 신규등록/수정',
    description: '',
    component: SY_0106,
    type: Types.O,
  },
  {
    key: 'SY_0107',
    title: '공통코드 관리',
    description: '',
    component: SY_0107,
    type: Types.C,
  },
  {
    key: 'SY_0108',
    title: '공통코드 등록',
    description: '',
    component: SY_0108,
    type: Types.O,
  },
  {
    key: 'SY_0109',
    title: '공통코드 상세',
    description: '',
    component: SY_0109,
    type: Types.O,
  },
  {
    key: 'SY_0010',
    title: '다운로드 관리',
    description: '',
    component: SY_0010,
    type: Types.C,
  },
];

export default { Types, Routes };
