import type { TranslationKey } from './en';

export const ko: Record<TranslationKey, string> = {
  'nav.docs': '문서',
  'nav.about': '소개',
  'nav.launchApp': '앱 실행',

  'header.home': 'IJA 홈',

  'lang.label': '언어',
  'lang.en': 'English',
  'lang.ko': '한국어',

  'theme.switchToDark': '다크 테마로 전환',
  'theme.switchToLight': '라이트 테마로 전환',

  'footer.tagline':
    'GIWA의 RWA 렌딩 레이어. 자산을 공급해 수익을 얻고, 토큰화된 담보로 대출받으세요.',
  'footer.developers': '개발자',
  'footer.documentation': '문서',
  'footer.github': 'GitHub',
  'footer.giwaExplorer': 'GIWA 익스플로러',
  'footer.resources': '리소스',
  'footer.about': '소개',
  'footer.giwa': 'GIWA',
  'footer.support': '지원',
  'footer.legal': '법적 고지',
  'footer.terms': '이용약관',
  'footer.privacy': '개인정보처리방침',
  'footer.copyright': 'IJA © 2026',

  'landing.title': 'GIWA의 모든 자산을 위한 신용.',

  'about.eyebrow': '[ 소개 ]',
  'about.title': 'IJA 소개',
  'about.sub': 'GIWA의 RWA 렌딩 레이어 — 체인이 보유한 모든 자산에 신용을 제공합니다.',
  'about.mission.heading': '미션',
  'about.mission.body':
    'IJA는 자본을 효율적이고 조합 가능하게 만듭니다. OP 스택 기반의 공개 레이어 2인 GIWA 위에 구축하여, 렌딩 시장을 저해해 온 비용과 지연을 제거합니다.',
  'about.why.heading': 'GIWA를 선택한 이유',
  'about.why.body':
    'GIWA는 OP 스택 기반의 EVM 호환 레이어 2로, IJA가 검증된 이더리움 도구와 낮은 거래 비용을 활용할 수 있게 합니다. 덕분에 실물 자산을 위한 대출과 예치가 빠르고 합리적인 비용으로 가능해집니다.',
  'about.roadmap.heading': '로드맵',
  'about.roadmap.body':
    '프로토콜은 현재 개발 중입니다. 향후 마일스톤에는 프로토콜 감사, 공개 테스트넷, GIWA 출시가 포함됩니다.',

  'docs.eyebrow': '[ 개발자 ]',
  'docs.title': '문서',
  'docs.sub':
    'IJA 위에서 구축하는 데 필요한 모든 것 — 프로토콜 개요, 렌딩 작동 방식, 컨트랙트 레퍼런스.',
  'docs.overview.heading': '개요',
  'docs.overview.body':
    'IJA는 GIWA의 과잉 담보 대출 프로토콜입니다. 사용자는 자산을 공급해 수익을 얻고, 토큰화된 담보를 활용해 대출받을 수 있습니다. 프로토콜은 현재 개발 중이며 아직 출시되지 않았습니다.',
  'docs.lending.heading': '렌딩',
  'docs.lending.body':
    '예치자는 유동성 풀에 자산을 공급하고 이자가 붙는 포지션을 받습니다. 이자는 차입 수요에 따라 발생하며 GIWA에서 실시간으로 정산됩니다.',
  'docs.borrowing.heading': '차입',
  'docs.borrowing.body':
    '차입자는 담보를 예치하고 각 자산의 LTV(담보인정비율) 한도까지 자금을 대출받습니다. 포지션은 건전성 지수(health factor)를 기반으로 하며, 유지 기준 아래로 떨어지면 자동으로 청산됩니다.',
  'docs.contracts.heading': '컨트랙트 주소',
  'docs.contracts.body':
    '스마트 컨트랙트는 개발 중입니다. 배포 주소와 전체 기술 레퍼런스는 프로토콜이 GIWA에서 출시된 후 이곳에 게시됩니다.',

  'privacy.eyebrow': '[ 법적 고지 ]',
  'privacy.title': '개인정보처리방침',
  'privacy.sub': '인터페이스를 이용할 때 IJA가 귀하의 정보를 처리하는 방법입니다.',
  'privacy.overview.heading': '개요',
  'privacy.overview.body':
    'IJA는 탈중앙화 프로토콜입니다. 당사는 귀하의 개인정보를 수집, 저장 또는 판매하지 않습니다. 귀하의 지갑 주소와 거래 내역은 블록체인에 공개됩니다.',
  'privacy.info.heading': '처리하는 정보',
  'privacy.info.body':
    '지갑을 연결하면 인터페이스가 공개 지갑 주소를 읽어 포지션을 표시합니다. 당사는 개인키나 시드 문구를 절대 수집하지 않습니다.',
  'privacy.storage.heading': '로컬 스토리지',
  'privacy.storage.body':
    '인터페이스는 테마 설정과 같은 환경설정을 브라우저의 localStorage에 저장할 수 있습니다. 이 데이터는 기기를 벗어나지 않으며 언제든지 삭제할 수 있습니다.',
  'privacy.thirdparty.heading': '제3자 서비스',
  'privacy.thirdparty.body':
    '인터페이스는 공개 RPC 엔드포인트를 사용하며 제3자 제공업체로부터 폰트를 불러올 수 있습니다. 이러한 제공업체는 자체 정책에 따라 연결 메타데이터를 처리할 수 있습니다.',
  'privacy.contact.heading': '문의',
  'privacy.contact.body':
    '이 정책에 대해 궁금한 점이 있으면 공식 커뮤니티 채널을 통해 문의해 주세요.',

  'terms.eyebrow': '[ 법적 고지 ]',
  'terms.title': '이용약관',
  'terms.sub': 'IJA 프로토콜과 웹사이트 이용에 적용되는 약관입니다.',
  'terms.overview.heading': '개요',
  'terms.overview.body':
    '본 이용약관("약관")은 IJA 웹사이트와 프로토콜에 대한 귀하의 접근 및 이용을 규율합니다. 인터페이스에 접근하거나 이용함으로써 귀하는 본 약관에 동의하게 됩니다.',
  'terms.use.heading': '프로토콜 이용',
  'terms.use.body':
    'IJA는 비수탁형 탈중앙화 대출 프로토콜입니다. 귀하는 자신의 거래와 지갑 및 개인키 보안에 전적으로 책임이 있습니다. 인터페이스는 귀하의 자산을 보관하거나 통제하지 않습니다.',
  'terms.risks.heading': '위험',
  'terms.risks.body':
    '탈중앙화 금융에는 스마트 컨트랙트 위험, 청산 위험, 시장 변동성 등 상당한 위험이 따릅니다. 공급한 자산의 일부 또는 전부를 잃을 수 있습니다. 프로토콜은 귀하의 책임하에 이용하세요.',
  'terms.warranty.heading': '보증의 부인',
  'terms.warranty.body':
    '인터페이스와 프로토콜은 "있는 그대로" 및 "이용 가능한 상태로" 제공되며, 특정 목적에의 적합성이나 비침해성을 포함하여 명시적 또는 묵시적인 어떠한 보증도 제공하지 않습니다.',
  'terms.liability.heading': '책임의 제한',
  'terms.liability.body':
    '법이 허용하는 최대 범위 내에서 IJA와 그 기여자는 프로토콜 이용으로 인해 발생하는 간접적, 부수적, 특별 또는 결과적 손해에 대해 책임을 지지 않습니다.',
  'terms.changes.heading': '변경',
  'terms.changes.body':
    '당사는 본 약관을 수시로 변경할 수 있습니다. 변경 이후에도 인터페이스를 계속 이용하는 것은 개정된 약관에 대한 동의로 간주됩니다.',

  'meta.title': 'IJA — GIWA의 RWA 렌딩 레이어',
  'meta.description':
    'IJA는 GIWA에 구축 중인 과잉 담보 RWA 렌딩 프로토콜입니다. 자산을 공급해 수익을 얻고, 토큰화된 담보로 대출받으세요.',
};
