// Korean copy. This file defines the shape every other locale must fill (see Dict in ./index.ts).
export const ko = {
  htmlLang: 'ko',
  ogLocale: 'ko_KR',
  // Shown in the language switcher, in the language itself.
  label: '한국어',
  site: {
    name: '헬로월드',
    description:
      '헬로월드는 잔고, 재고, 주문, 예약처럼 틀리면 안 되는 숫자를 다루는 트랜잭션 시스템의 데이터베이스 문제를 해결합니다.',
    representative: '최욱진',
    address: '경기도 파주시 술이홀로 409',
  },
  footer: {
    representative: '대표자',
    registration: '사업자등록번호',
  },
  home: {
    hero: {
      title: '틀리면 안 되는 숫자를 다루는 데이터베이스 문제를 해결합니다.',
      lead: '잔고, 재고, 주문, 예약. 트랜잭션 시스템에서 숫자가 어긋나거나 부하가 몰릴 때 느려진다면, FDE(현장 배치 엔지니어)가 팀에 합류해 스키마와 쿼리, 트랜잭션에서 원인을 찾아 고칩니다.',
      points: [
        {
          strong: '데이터베이스 전문 개발자 1명이 진단부터 수정까지 맡습니다.',
          body: '원인 분석, 설계 변경, 구현, 배포까지 한 사람이 책임지므로 전달 과정에서 생기는 누락과 지연이 없습니다.',
        },
        {
          strong: '처음 2주는 무료입니다.',
          body: '실제 시스템에서 문제를 함께 확인해 보고 계속할지 결정하실 수 있습니다.',
        },
        {
          strong: '프로젝트별로 계약합니다.',
          body: '필요한 범위만큼 계약하고, 프로젝트가 끝나면 계약도 함께 끝납니다.',
        },
      ],
      primary: '포트폴리오 보기',
      secondary: '프로젝트 문의',
    },
    fit: {
      eyebrow: "Who it's for",
      title: '이런 증상이 있다면 지금이 적기입니다',
      note: '예산과 결정권을 가진 분이 직접 판단해야 하는 프로젝트를 위해 만든 방식입니다.',
      items: [
        {
          situation: '숫자가 맞지 않는다',
          pain: '재고보다 많이 팔리거나 잔고가 원장과 어긋나서, 사람이 직접 대사하고 보정합니다.',
          answer: '어긋남이 시작되는 트랜잭션 경로를 찾아, 규칙을 애플리케이션 코드가 아니라 데이터베이스 제약과 트랜잭션 경계에서 지키도록 고칩니다.',
        },
        {
          situation: '사용자가 몰리면 느려지고 멈춘다',
          pain: '평소에는 괜찮다가, 사용자가 한꺼번에 몰리는 순간 데드락과 잠금 대기로 꼬리 지연이 급격히 늘어납니다.',
          answer: '실제 부하에서 잠금 경합과 실행 계획을 분석하고, 개선 전후의 수치를 함께 확인합니다.',
        },
        {
          situation: '테이블이 커져서 손대기가 어렵다',
          pain: '원장과 주문 테이블이 커지면서 쿼리가 느려졌는데, 인덱스 하나를 바꾸는 일도 장애가 날까 봐 미루고 있습니다.',
          answer: '인덱스와 쿼리, 파티셔닝, 보관 구조를 다시 설계하고, 운영 중인 서비스에 미치는 영향을 줄이는 순서로 적용합니다.',
        },
        {
          situation: '마이그레이션과 업그레이드를 미루고 있다',
          pain: '데이터베이스 버전 업그레이드나 이전이 필요하다는 것은 알지만, 구조를 아는 사람이 떠났거나 없어서 시작하지 못합니다.',
          answer: '데이터 변환과 검증 절차를 설계하고, 이전 전후의 데이터가 일치하는지 확인하며 진행합니다.',
        },
      ],
      cta: '하나라도 해당된다면, 2주 무료 협업으로 먼저 확인해 보세요.',
      ctaButton: '무료 2주 문의',
    },
    scope: {
      eyebrow: 'Scope',
      title: '틀리면 안 되는 네 가지 숫자',
      note: '업종이 달라도 문제의 구조는 같습니다. 여러 요청이 동시에 같은 숫자를 바꿀 때, 그 결과는 언제나 맞아야 합니다.',
      items: [
        { name: '잔고', where: '결제, 지갑, 거래소', body: '이중 지급이 없고, 원장과 잔고가 어긋나지 않습니다.' },
        { name: '재고', where: '커머스, 물류', body: '가진 것보다 많이 팔리지 않습니다.' },
        { name: '주문', where: '마켓플레이스, 공급망', body: '주문이 중복되거나 유실되지 않습니다.' },
        { name: '예약', where: '좌석, 일정, 자원', body: '같은 자리가 두 번 예약되지 않습니다.' },
      ],
    },
    why: {
      eyebrow: 'WHY',
      title: '헬로월드가 해결할 수 있는 이유',
      lead: '10년 이상 금융 거래, 대용량 운영 데이터베이스, 분산 시스템을 다뤄 온 개발자가 OLTP 데이터베이스 엔진을 직접 만들고 있기 때문입니다.',
      items: [
        {
          area: '데이터베이스 엔진',
          body: 'MVCC, WAL, B+ Tree를 갖춘 OLTP 엔진 KDBS를 직접 설계하고 구현하고 있습니다. 제약과 내구성이 엔진 안에서 어떻게 지켜지는지 압니다.',
        },
        {
          area: '거래 시스템',
          body: '암호화폐 거래소의 체결 시스템과 잔고 · 트랜잭션 서비스를 설계하고, 금융 거래 시스템의 법적 요건에 맞춰 다중화했습니다.',
        },
        {
          area: '대용량 운영 데이터베이스',
          body: '10TB 이상 운영 데이터베이스의 인덱스 설계와 쿼리 튜닝, 데이터 변환 · 통합을 맡았습니다.',
        },
        {
          area: '분산 시스템',
          body: '워크플로우 실행 엔진과 마이크로서비스 사이의 캐시 레이어를 개발해 네트워크 지연과 API 폴링 오버헤드를 줄였습니다.',
        },
        {
          area: 'AI 도구',
          body: 'AI 도구를 개발 과정 전반에 전문적으로 활용해, 같은 기간에 더 넓은 범위를 검증된 품질로 구현합니다.',
        },
      ],
      close: ['경험이 판단하고, AI가 속도를 냅니다.', '그래서 한 사람이 진단부터 운영까지 책임질 수 있습니다.'],
    },
    about: { eyebrow: 'About', title: '진단부터 운영까지' },
    contact: {
      eyebrow: 'Contact',
      title: '해결할 데이터베이스 문제가 있다면 알려 주세요.',
      lead: '회사 규모, 직무, 문의 내용과 답장을 받을 이메일을 남겨 주세요. 확인 후 입력하신 이메일로 답장드립니다. 보통 당일 연락드립니다.',
    },
    projects: { eyebrow: 'Projects', title: '포트폴리오', more: '전체 포트폴리오 보기' },
    services: {
      eyebrow: 'Services',
      title: '데이터베이스 개발부터 운영 관리까지 지원합니다',
      note: '장애가 난 뒤에만 부르는 외주가 아닙니다. 새 기능의 데이터 설계, 운영 중인 데이터베이스의 점검과 관리, 비용이 드는 데이터베이스의 전환까지 같은 엔지니어가 맡습니다.',
      more: '서비스 자세히 보기',
    },
    oracle: {
      eyebrow: 'Oracle cost',
      title: 'Oracle 비용이 감당하기 어렵다면',
      lead: '라이선스와 유지보수 비용은 해마다 나가는데, 실제 업무의 대부분은 주문, 결제, 예약, 원장처럼 키로 찾고 짧게 끝나는 트랜잭션입니다. 그 부분부터 비용이 적게 드는 데이터베이스로 옮길 수 있습니다.',
      items: [
        {
          title: 'PostgreSQL로 전환',
          body: '범용 업무는 PostgreSQL로 옮깁니다. 스키마, SQL, PL/SQL을 변환하고, 이전 전후 데이터의 건수와 합계를 대사합니다.',
        },
        {
          title: 'KDBS로 핵심 트랜잭션 전환',
          body: '키 기반의 짧은 트랜잭션이 대부분인 업무는 헬로월드가 직접 개발하는 OLTP 데이터베이스 KDBS로 옮길 수 있습니다.',
        },
        {
          title: '단계적 이전',
          body: '한 번에 모두 옮기지 않습니다. 업무 하나씩 옮기고 병행 운영으로 결과를 비교한 뒤 전환합니다.',
        },
      ],
      primary: '전환 방법 보기',
      secondary: 'KDBS 알아보기',
    },
    ecosystem: {
      eyebrow: 'Products & resources',
      title: '직접 만들고, 공개합니다',
      note: '고객사의 데이터베이스를 진단하는 엔지니어가 데이터베이스 엔진과 학습 자료, 개발 도구를 직접 만듭니다.',
      items: [
        { label: 'Product', title: 'KDBS', body: '모던 소프트웨어를 위한 OLTP 데이터베이스. 운영할 것이 적고, 규칙은 엔진이 지킵니다.', link: '제품 소개' },
        { label: 'Learn', title: 'All About Database', body: 'Oracle, PostgreSQL, SQL Server, KDBS를 브라우저에서 실행하며 원리와 튜닝을 익히는 학습 사이트입니다.', link: '사이트 소개' },
        { label: 'Free tools', title: '무료 생산성 도구', body: 'SSH 클라이언트, DB 툴, API 테스트 툴을 개발하고 있으며 무료로 제공할 예정입니다.', link: '도구 소개' },
      ],
    },
  },
  services: {
    title: 'Services',
    description: '헬로월드의 데이터베이스 개발 지원, 운영 관리 지원, 성능 튜닝, Oracle 전환 서비스를 소개합니다.',
    eyebrow: 'Services',
    heading: '데이터베이스 개발 및 관리 지원',
    lead: '데이터베이스 전문 엔지니어가 팀에 합류해 설계와 개발을 돕고, 운영 중인 데이터베이스를 점검하고 관리합니다. 개발팀에 DBA가 없거나, 구조를 아는 사람이 떠났거나, 데이터베이스 비용을 줄여야 하는 회사를 위한 서비스입니다.',
    areas: [
      {
        id: 'development',
        label: '01',
        title: '개발 지원',
        body: '새 기능을 만들 때 데이터 모델과 트랜잭션을 처음부터 맞게 설계합니다.',
        points: [
          '스키마와 데이터 모델 설계, 제약 조건과 인덱스 설계',
          '트랜잭션 경계와 동시성 제어 설계(잠금, 격리 수준, 재시도)',
          'SQL 작성과 리뷰, ORM이 만드는 쿼리 점검',
          '스키마 변경과 데이터 마이그레이션 스크립트 작성',
          '배포 전 부하 테스트와 실행 계획 확인',
        ],
      },
      {
        id: 'operations',
        label: '02',
        title: '운영 관리 지원',
        body: '운영 중인 데이터베이스를 정기적으로 점검하고, 문제가 커지기 전에 고칩니다.',
        points: [
          '세션, 잠금과 블로킹, 긴 트랜잭션, 대기 이벤트 진단',
          'Top SQL 분석과 실행 계획 안정화, 옵티마이저 통계 관리',
          '공간 사용량, 객체 크기, 인덱스 유지보수 점검',
          '백업 정책 수립과 복구 리허설',
          '사용자와 권한, 감사 설정 점검',
          '복제 구성과 인스턴스 상태 모니터링',
        ],
      },
      {
        id: 'tuning',
        label: '03',
        title: '성능 튜닝',
        body: '느린 쿼리와 부하가 몰릴 때의 지연을 실제 실행 계획과 측정값으로 해결합니다.',
        points: [
          '실행 계획 분석과 쿼리 재작성, 조인 순서와 방식 조정',
          '인덱스 재설계, 파티셔닝과 보관 구조 설계',
          '잠금 경합과 데드락 원인 분석',
          '개선 전후의 응답 시간과 처리량을 같은 조건에서 측정',
        ],
      },
      {
        id: 'migration',
        label: '04',
        title: 'Oracle 전환',
        body: 'Oracle 라이선스 비용이 부담된다면, 업무별로 PostgreSQL 또는 KDBS로 옮깁니다.',
        points: [
          '사용 중인 Oracle 기능과 의존하는 SQL, PL/SQL 목록화',
          '업무별 전환 대상 선택: PostgreSQL, KDBS, 또는 Oracle 유지',
          '스키마, SQL, 프로시저 로직 변환',
          '데이터 이전과 건수 · 합계 대사, 병행 운영 후 전환',
        ],
      },
    ],
    databases: {
      eyebrow: 'Databases',
      title: '다루는 데이터베이스',
      note: '같은 쿼리가 데이터베이스마다 어떻게 다르게 실행되는지 직접 비교하며 일합니다. 네 가지 모두 All About Database에서 실습 환경을 운영하고 있습니다.',
      items: [
        { title: 'Oracle', body: '실행 계획과 힌트, 대기 이벤트, PL/SQL. 전환 전 진단과 튜닝.' },
        { title: 'PostgreSQL', body: 'Oracle 전환의 기본 대상. MVCC와 VACUUM, 실행 계획, 인덱스.' },
        { title: 'SQL Server', body: '실행 계획과 잠금, 대기 통계, 인덱스 유지보수.' },
        { title: 'KDBS', body: '헬로월드가 직접 개발하는 OLTP 데이터베이스. 엔진 개발자가 직접 지원합니다.' },
      ],
    },
    migration: {
      eyebrow: 'Oracle migration',
      title: 'Oracle에서 옮기는 순서',
      note: '비용을 줄이는 것보다 숫자가 어긋나지 않는 것이 먼저입니다. 각 단계는 결과를 확인한 뒤에 다음으로 넘어갑니다.',
      steps: [
        { title: '현황 진단', body: '스키마, SQL, PL/SQL, 배치 작업과 사용 중인 Oracle 기능을 목록으로 만들고, 업무별로 옮기기 쉬운 정도를 나눕니다.' },
        { title: '전환 대상 선택', body: '업무마다 PostgreSQL, KDBS, Oracle 유지 중 하나를 고르고, 예상 작업량과 위험을 정리합니다.' },
        { title: '변환과 이전', body: '스키마와 SQL, 프로시저 로직을 변환하고, 데이터를 옮긴 뒤 건수와 합계를 대사합니다.' },
        { title: '병행 운영과 전환', body: '기존 시스템과 함께 운영하며 결과와 성능을 비교하고, 확인이 끝난 업무부터 전환합니다.' },
      ],
    },
    engagement: { eyebrow: 'How we work', title: '진행 방식' },
    cta: {
      title: '어디서부터 시작할지 함께 정하겠습니다.',
      body: '처음 2주는 무료입니다. 실제 시스템에서 문제와 범위를 함께 확인한 뒤 계약 여부를 결정하실 수 있습니다.',
      button: '프로젝트 문의',
    },
  },
  kdbs: {
    title: 'KDBS',
    description: 'KDBS는 키 기반 읽기 · 쓰기와 짧은 트랜잭션에 집중한 OLTP 데이터베이스입니다. 헬로월드가 직접 개발하고 도입을 지원합니다.',
    eyebrow: 'Product',
    heading: 'KDBS',
    tagline: '모던 소프트웨어를 위한 OLTP 데이터베이스',
    lead: '주문, 결제, 예약, 원장처럼 키로 찾고 짧게 끝나는 트랜잭션이 업무의 대부분이라면, 그 부분에 범용 상용 데이터베이스의 비용을 계속 낼 필요는 없습니다. KDBS는 그 범위에만 집중한 데이터베이스이고, 헬로월드가 엔진을 직접 개발하며 도입과 운영을 지원합니다.',
    actions: { primary: '도입 상담', sandbox: '샌드박스에서 실행해 보기' },
    why: {
      eyebrow: 'Why KDBS',
      title: '범용성 대신 트랜잭션에 집중했습니다',
      points: [
        {
          title: '필요한 범위만 만듭니다',
          body: '분석, 확장 기능, 모든 종류의 워크로드를 지원하는 대신 키 기반 접근, 키를 따라가는 조인, 짧은 트랜잭션에 범위를 좁혔습니다.',
        },
        {
          title: '운영 인력이 적게 듭니다',
          body: 'VACUUM 같은 정기 작업이 없고, 실행 계획이 밤사이 바뀌지 않으며, 설정은 약 55개입니다. 전담 DBA 없이 운영하는 팀을 기준으로 설계했습니다.',
        },
        {
          title: '엔진 개발자가 직접 지원합니다',
          body: '문제가 생기면 엔진을 만든 엔지니어가 원인을 확인합니다. 벤더 지원 창구를 거치지 않습니다.',
        },
      ],
    },
    numbers: {
      eyebrow: 'Benchmarks',
      title: 'PostgreSQL 18.6과 비교한 결과',
      note: '같은 장비와 같은 워크로드에서 측정했습니다. 측정 방법과 원본 수치는 kdbs.dev 블로그에 공개되어 있습니다.',
      items: [
        { metric: '1.25x', title: '전체 워크로드 완료 시간', body: '시장 데이터를 적재하고 재생하고 검증하는 백테스트가 13.8초에 끝났습니다. PostgreSQL은 17.3초입니다.', href: 'https://kdbs.dev/blog/kdbs-vs-postgresql-18', link: '측정 방법' },
        { metric: '1.76–1.98x', title: '기본 키에서 시작하는 조인', body: '기본 키에서 출발하는 조인을 PostgreSQL의 약 두 배 속도로 처리했습니다.', href: 'https://kdbs.dev/blog/kdbs-vs-postgresql-18-statements', link: '측정 방법' },
        { metric: '12–25%', title: '더 낮은 쓰기 지연', body: '트랜잭션 안의 단일 행 INSERT, UPDATE의 중앙값 지연이 PostgreSQL의 0.75~0.88배입니다.', href: 'https://kdbs.dev/blog/kdbs-vs-postgresql-18-statements', link: '측정 방법' },
      ],
    },
    operations: {
      eyebrow: 'Operations',
      title: '운영할 것이 적습니다',
      items: [
        { title: '정기 정리 작업이 없습니다', body: 'UPDATE는 제자리에 쓰고 이전 버전은 undo 레코드로 보내 자동으로 재활용합니다. VACUUM 일정도, 테이블 팽창 감시도 필요 없습니다.' },
        { title: '실행 계획이 바뀌지 않습니다', body: '실행 계획은 문장을 파싱할 때 정해집니다. 최신으로 유지해야 할 통계도, 데이터가 늘면서 바뀌는 계획도 없습니다.' },
        { title: '프로세스 하나, 파일 하나', body: '약 7MB의 kds_server 바이너리 하나가 프로세스 하나로 실행되고, 데이터는 데이터 파일 하나와 WAL 하나에 있습니다.' },
        { title: '설정 약 55개', body: 'PostgreSQL 18.6의 399개에 비해 약 55개이며, 한 줄 설정으로 시작합니다. 잘못 적은 설정은 무시되지 않고 서버가 시작을 거부합니다.' },
      ],
    },
    integrity: {
      eyebrow: 'Correctness',
      title: '규칙은 애플리케이션이 아니라 엔진이 지킵니다',
      items: [
        { title: '그룹 한도 단언', body: 'SQL-92 CREATE ASSERTION을 그룹별 COUNT(*) · SUM 상한으로 구현했습니다. 재고나 한도를 넘는 쓰기는 실행 전에 거부됩니다.' },
        { title: '다시 쓰이지 않는 식별자', body: '커밋된 48비트 기본 키는 다른 행을 가리키지 않습니다. 저장해 둔 id가 엉뚱한 행을 가리킬 수 없습니다.' },
        { title: '트랜잭션별 내구성', body: '트랜잭션마다 strict, group, relaxed 중 하나를 고르고, 등급마다 유실될 수 있는 범위가 명시되어 있습니다.' },
        { title: '고칠 수 있는 오류', body: '거부된 문장은 원인이 된 토큰의 바이트 위치를 함께 돌려줍니다. 사람과 코딩 에이전트 모두 바로 고칠 수 있습니다.' },
      ],
    },
    fit: {
      eyebrow: 'Scope',
      title: '맞는 업무와 맞지 않는 업무',
      good: {
        head: 'KDBS가 맞는 업무',
        items: [
          '주문, 결제, 예약, 원장처럼 키로 읽고 쓰는 업무',
          '짧은 트랜잭션과 낮은 꼬리 지연이 중요한 서비스',
          '서비스마다 작은 데이터베이스를 따로 두는 구조',
          '코드나 AI 에이전트가 SQL을 작성하는 시스템',
        ],
      },
      bad: {
        head: '다른 데이터베이스가 맞는 업무',
        items: [
          '대량 집계와 분석 리포트 중심의 업무',
          '확장 기능이나 특정 벤더 기능에 의존하는 업무',
          'Oracle SQL과 PL/SQL을 수정 없이 그대로 실행해야 하는 경우',
        ],
      },
      note: 'KDBS는 Oracle과 호환되는 데이터베이스가 아닙니다. 전환할 때는 헬로월드가 SQL과 프로시저 로직을 변환하고, KDBS에 맞지 않는 업무는 PostgreSQL로 옮기거나 그대로 둡니다.',
    },
    adoption: {
      eyebrow: 'Adoption',
      title: '도입 절차',
      steps: [
        { title: '샌드박스에서 확인', body: 'kdbs.dev 샌드박스에서 설치 없이 SQL을 실행해 봅니다.' },
        { title: '대상 업무 선정', body: '현재 시스템에서 KDBS로 옮기기 좋은 업무를 함께 고르고, 비교할 수치를 정합니다.' },
        { title: '2주 무료 검증', body: '선정한 업무 하나를 KDBS로 옮겨 기존 데이터베이스와 같은 조건에서 측정합니다.' },
        { title: '전환과 운영 지원', body: '결과를 확인한 뒤 단계적으로 전환하고, 운영 중 문제는 엔진 개발자가 직접 지원합니다.' },
      ],
      terms: '라이선스와 도입 조건은 문의해 주시면 안내해 드립니다.',
    },
    links: {
      eyebrow: 'More',
      title: '더 알아보기',
      items: [
        { title: 'kdbs.dev', body: 'KDBS 공식 사이트. 설계 원칙과 아키텍처, 측정 결과를 소개합니다.', href: 'https://kdbs.dev/', link: '사이트 방문' },
        { title: '샌드박스', body: '브라우저에서 KDBS에 직접 SQL을 실행합니다. 예제 테이블이 준비되어 있습니다.', href: 'https://kdbs.dev/sandbox', link: '실행해 보기' },
        { title: '문서', body: '시작하기, 개념, SQL 레퍼런스, 서버 설정 레퍼런스.', href: 'https://kdbs.dev/docs', link: '문서 보기' },
        { title: '개발 사례 연구', body: '문제 정의와 설계 결정, 지금까지의 결과를 정리했습니다.', href: '/projects/kdbs/', link: '사례 연구 읽기' },
      ],
    },
    cta: {
      title: '옮길 수 있는 업무가 있는지 먼저 확인해 보세요.',
      body: '현재 데이터베이스와 업무를 알려 주시면, KDBS나 PostgreSQL로 옮길 수 있는 범위와 순서를 함께 정리합니다.',
      button: '도입 상담',
    },
  },
  aad: {
    title: 'All About Database',
    description: 'All About Database는 Oracle, PostgreSQL, SQL Server, KDBS를 브라우저에서 실행하며 데이터베이스 원리와 SQL 튜닝을 익히는 학습 사이트입니다.',
    eyebrow: 'Learn',
    heading: 'All About Database',
    lead: '헬로월드가 만들고 운영하는 데이터베이스 학습 사이트입니다. 네 가지 데이터베이스를 설치 없이 브라우저에서 실행하며, 저장 구조와 트랜잭션의 원리부터 실행 계획과 튜닝, 운영 점검까지 다룹니다.',
    visit: 'database.devio.sh 방문하기',
    url: 'https://database.devio.sh/',
    dbs: {
      eyebrow: 'Sandbox',
      title: '브라우저에서 바로 실행하는 네 가지 데이터베이스',
      note: '같은 쿼리를 데이터베이스마다 실행해 결과와 실행 계획을 나란히 비교할 수 있습니다.',
      items: [
        { title: 'Oracle 23ai', body: '실행 계획, 힌트, 부분범위 처리를 실습합니다.' },
        { title: 'PostgreSQL 17', body: 'Oracle과 같은 주제를 PostgreSQL의 방식으로 비교합니다.' },
        { title: 'SQL Server 2022', body: '같은 튜닝 주제를 SQL Server의 실행 계획으로 확인합니다.' },
        { title: 'KDBS 3.4', body: '고정 실행 계획과 그룹 한도 단언을 직접 실행해 봅니다.' },
      ],
    },
    contents: {
      eyebrow: 'Contents',
      title: '담고 있는 내용',
      items: [
        {
          label: '아티클 7장',
          title: '데이터베이스 숨은 원리',
          body: '데이터가 어디에 어떻게 저장되고, 어떻게 안전하게 갱신되는지 설명합니다. DBMS마다 무엇이 다른지 비교합니다.',
          points: ['레코드와 페이지, 카탈로그, B+Tree와 인덱스', '트랜잭션, WAL, Durability', 'MVCC와 격리 수준'],
        },
        {
          label: '레슨 28개',
          title: 'SQL 레슨',
          body: 'SELECT 기초부터 실무에서 쓰는 고급 SQL까지 단계별로 실습합니다.',
          points: ['조건, NULL 논리, 페이징, GROUP BY, 조인', '서브쿼리, 집합 연산, 재귀 CTE', '윈도 함수, gaps and islands, ROLLUP, PIVOT', 'KDBS SQL 방언 레슨 4개'],
        },
        {
          label: '시나리오 57개',
          title: 'SQL 튜닝 시나리오',
          body: '테이블 구조를 바꾸지 않고 쿼리 재작성, 힌트, 조인 방식 선택, 부분범위 처리만으로 느린 쿼리를 해결합니다.',
          points: ['Oracle 19개, PostgreSQL 15개, SQL Server 15개, KDBS 8개', '인덱스 컬럼 가공, 키셋 페이징, 스칼라 서브쿼리, 조인 순서', 'NL 조인과 해시 조인, 서브쿼리 Unnesting, NOT IN의 NULL 함정'],
        },
        {
          label: '가이드 21개',
          title: '운영 가이드',
          body: '운영 중인 데이터베이스에서 무엇을 어떻게 확인하는지 정리했습니다.',
          points: ['세션, 잠금과 블로킹, 긴 트랜잭션, 대기 이벤트', 'Top SQL, 캐시된 실행 계획, 옵티마이저 통계, 계획 안정성', '공간과 객체 크기, 인덱스 유지보수, 로그 관리', '권한과 감사, 백업과 복구, 파라미터, 복제'],
        },
        {
          label: '문서 50여 개',
          title: 'DB 위키',
          body: 'PostgreSQL TOAST, InnoDB 버퍼 풀, Oracle LOB처럼 제품별 기능의 동작과 설정, 확인 방법을 문서 하나에 하나씩 설명합니다.',
        },
      ],
    },
    why: {
      eyebrow: 'Why it matters',
      title: '자료를 쓰는 엔지니어가 고객사의 데이터베이스를 진단합니다',
      body: 'All About Database의 튜닝 시나리오와 운영 가이드는 헬로월드가 고객사에서 하는 일과 같은 내용입니다. 운영 가이드의 점검 항목은 운영 관리 지원의 점검 항목이 되고, 튜닝 시나리오의 방법은 성능 튜닝에 그대로 쓰입니다. 어떤 수준으로 일하는지 계약 전에 직접 확인해 보세요.',
      services: '서비스 보기',
    },
  },
  tools: {
    title: 'Tools',
    description: '헬로월드가 개발 중인 무료 생산성 도구: SSH 클라이언트, DB 툴, API 테스트 툴.',
    eyebrow: 'Free tools',
    heading: '개발자를 위한 무료 생산성 도구',
    lead: '헬로월드가 매일 쓰려고 만들고 있는 도구를 무료로 공개할 예정입니다. 서버에 접속하고, 데이터베이스를 확인하고, API를 호출하는 일. 데이터베이스 문제를 다룰 때 가장 자주 여는 세 가지입니다.',
    status: '개발 중',
    items: [
      { label: 'SSH', title: 'SSH 클라이언트', body: '서버 접속과 세션 관리를 위한 SSH 클라이언트입니다.' },
      { label: 'Database', title: 'DB 툴', body: '데이터베이스에 접속해 쿼리를 실행하고 결과와 실행 계획을 확인하는 도구입니다.' },
      { label: 'API', title: 'API 테스트 툴', body: 'HTTP API 요청을 작성해 보내고 응답을 확인하는 도구입니다.' },
    ],
    price: { title: '모두 무료입니다', body: '세 가지 도구 모두 무료로 제공할 예정입니다. 출시 일정과 지원 환경은 준비되는 대로 이 페이지에 안내합니다.' },
    cta: {
      title: '출시 소식을 받아 보세요.',
      body: '문의 양식에 "도구 출시 알림"이라고 남겨 주시면, 출시될 때 입력하신 이메일로 알려 드립니다.',
      button: '출시 알림 신청',
    },
  },
  guide: {
    steps: [
      { title: '2주 무료 협업', body: 'FDE가 현장에 합류해 실제 업무를 함께 진행합니다. 비용은 없습니다.' },
      { title: '범위와 마일스톤 합의', body: '프로젝트를 마일스톤으로 나누고, 마일스톤마다 결과물과 금액을 정합니다.' },
      { title: '계약 체결, 계약금 7%', body: '프로젝트별로 계약합니다. 계약금은 전체 금액의 7%입니다.' },
      { title: '마일스톤별 납입', body: '남은 금액은 마일스톤이 끝날 때마다 나누어 납입합니다.' },
    ],
    terms: [
      { head: '최소화된 계약금 7%', body: '처음 시작하는 부담을 줄이기 위해 계약금은 전체 금액의 7%로 낮췄습니다.' },
      { head: '마일스톤별 납입', body: '결과물을 확인한 뒤 다음 금액을 납입합니다. 확인하지 않은 작업의 비용은 먼저 내지 않습니다.' },
      { head: '위약금 없는 중도 해지', body: '마일스톤이 끝나는 시점에는 언제든 계약을 해지할 수 있고, 위약금은 없습니다.' },
    ],
  },
  about: {
    title: 'About',
    lead: '작은 팀이지만, 맡은 서비스의 지연 시간과 장애율을 끝까지 책임집니다.',
    primary: '프로젝트 문의',
    secondary: '포트폴리오 보기',
  },
  projects: {
    title: 'Projects',
    description: '헬로월드가 수행한 프로젝트와 목표 수치 대비 실제 결과를 정리한 포트폴리오입니다.',
    heading: '포트폴리오',
    note: '모든 프로젝트는 시작 전에 정한 목표 수치와 실제 결과를 함께 기록합니다.',
    caseStudy: 'Case study',
    readMore: '사례 연구 읽기',
    back: '포트폴리오',
  },
  form: {
    size: '회사 규모',
    sizePlaceholder: '선택해 주세요',
    // Keys are the codes the server accepts (SIZES in server.mjs).
    sizes: {
      '1-10': '1~10명',
      '11-50': '11~50명',
      '51-200': '51~200명',
      '201-1000': '201~1000명',
      '1000+': '1000명 이상',
    },
    role: '직무',
    rolePlaceholder: '예: 대표, CTO, 개발 총괄',
    message: '문의 내용',
    messagePlaceholder: '겪고 있는 증상이나 해결하고 싶은 문제를 적어 주세요.',
    email: '이메일',
    emailPlaceholder: '답장을 받을 이메일 주소',
    submit: '문의 보내기',
    sending: '보내는 중입니다.',
    sent: '접수했습니다. 확인 후 입력하신 이메일로 답장드립니다. 보통 당일 연락드립니다.',
    // Keys are the error codes the server returns; `failed` covers everything else.
    errors: {
      failed: '전송하지 못했습니다. 잠시 후 다시 시도해 주세요.',
      too_long: '내용이 너무 깁니다.',
      rate_limited: '잠시 후 다시 시도해 주세요.',
      size: '회사 규모를 선택해 주세요.',
      role: '직무를 입력해 주세요.',
      message: '문의 내용을 입력해 주세요.',
      email: '이메일 주소를 확인해 주세요.',
    },
  },
};
