# 영어 문장 검토 목록

본인이 읽고 정할 영어 문장을 한 줄씩 올린다. 상태는 「검토 전」 → 「확인」(그대로) 또는 「고침」(바꾼 문장을 옆에 적음).
2026-10-19의 전체 검토는 [EN_REVIEW_2026_10_19.md](EN_REVIEW_2026_10_19.md)에 따로 있다.

- 화면에서는 검토 전 문장이 있는 칸 끝에 작은 한 줄 「Draft, not yet reviewed by the maker.」가 붙는다(`enOnly.draftNote`, `.draft-note`). 영어 화면에만 나온다.
- 한 칸의 문장을 모두 확인하면, 그 칸의 `draftNote`를 빼고 이 표의 상태를 바꾼다. 시험 `tests/en-landing-drafts.test.tsx`가 표와 화면을 함께 본다.

## 2026-11-10 · 영어 첫 화면에 새로 둔 세 칸 (초안)

한국어 첫 화면에만 있던 세 가지를 영어에도 두었다. 뜻은 한국어와 같게 했고, 새 주장이나 약속은 더하지 않았다. 더한 것은 「한국어로 된 쪽」이라는 사실 하나뿐이다(단어 목록과 뇌 지도는 한국어만 있다).

| # | 칸 | 키 | 한국어 | 영어 초안 | 상태 |
|---|---|---|---|---|---|
| 1 | 공통 | `enOnly.draftNote` | (없음, 영어에만) | Draft, not yet reviewed by the maker. | 검토 전 |
| 2 | 상담·수련 칸 | `enOnly.practitioner.summary` | 상담·수련 현장에서 보시는 분께 | For those using this in counseling or clinical training | 검토 전 |
| 3 | 상담·수련 칸 | `enOnly.practitioner.lines[0]` | 이 도구는 성인이 스스로 쓰는 자기관찰 도구입니다. 상담에서 함께 쓰신다면, 내담자가 자기 기기에서 직접 고르고 적게 해 주세요. 기록을 대신 적거나 평가 자료로 쓰도록 만들지 않았습니다. | This is a self-observation tool for adults to use on their own. If you use it in counseling, please have the client choose and write on their own device. It was not made for someone else to fill in entries on the client’s behalf or to be used as assessment material. | 검토 전 |
| 4 | 상담·수련 칸 | `enOnly.practitioner.lines[1]` | 적은 내용은 이 기기 밖 어디로도 보내지지 않습니다. 기관의 공용 기기에서 썼다면 마친 뒤 「지난 기록」에서 「이 기기의 기록 모두 지우기」를 눌러 주세요. | Nothing written here is sent anywhere off this device. If it was used on a shared device at an institution, please go to “Past entries” afterward and press “Delete all entries on this device.” | 검토 전 |
| 5 | 상담·수련 칸 | `enOnly.practitioner.lines[2]` | 두 사람 이상이 함께 쓸 때는 한 사람에 기기 하나를 권합니다. 한 화면에서 함께 고르면, 내 느낌보다 옆 사람의 반응에 맞춰 고르게 되기 쉽습니다. | When two or more people use it together, one device per person is recommended. When people choose together on one screen, it is easy to end up choosing based on the other person’s reaction rather than their own feeling. | 검토 전 |
| 6 | 상담·수련 칸 | `enOnly.practitioner.mailBefore` | 단어 목록, 문장, 안전 안내에서 개선이 필요한 곳이 있으면 (메일 주소) | If any part of the word list, the wording or the safety information needs improving, please write to (mail address) | 검토 전 |
| 7 | 상담·수련 칸 | `enOnly.practitioner.mailAfter` | 으로 알려 주세요. 내담자 정보나 사례는 적지 말아 주세요. | . Please do not include client information or case details. | 검토 전 |
| 8 | 단어 목록 링크 | `enOnly.practitioner.wordsLink` | 단어 목록 보기 → | See the word list (in Korean) → | 검토 전 |
| 9 | 뇌 지도 줄 | `about.atlasLead` | 몸과 뇌가 감정과 어떻게 이어지는지, 교과서와 연구가 어디까지 말하고 어디서 의견이 갈리는지는 만든 사람의 홈페이지에 따로 모으고 있습니다(작업 중). | Material on how the body and brain relate to emotion, including what textbooks and studies say and where they disagree, is being collected on the maker’s homepage (in Korean, a work in progress). | 검토 전 |
| 10 | 뇌 지도 줄 | `about.atlasLink` | 뇌 지도 | Brain map | 검토 전 |

### 고를 때 본 것

- 2: 「수련」은 상담·임상 수련(수련생)으로 읽어 clinical training으로 했다. 「보시는 분」은 화면을 보는 사람이 아니라 현장에서 일하는 사람이라 using this in으로 했다.
- 4: 단추 이름은 영어 화면의 실제 이름(`landing.records` 「Past entries」, `records.deleteAll` 「Delete all entries on this device」)을 그대로 썼다.
- 5: 2026-11-10 사용자 의견으로 한국어부터 바꿈.
- 6–7: 한국어처럼 메일 주소가 두 조각 사이에 링크로 들어간다. 주소는 한국어와 같은 것을 쓴다(`koOnly.practitioner.mailAddress`).
- 8: /words 쪽이 한국어뿐이라 (in Korean)을 더했다. 링크에는 `hrefLang="ko"`를 달았다(꼬리말의 약관 링크와 같은 방식).
- 9–10: 2026-11-05에 써 두고 화면에 내지 않았던 문장이다(커밋 46145b5). 이번에 처음 화면에 나온다. 뇌 지도 링크에도 `hrefLang="ko"`를 달았다.

## 2026-11-12 · 결과 화면 맨 아래 도움 한 줄 (초안)

11/11 점검 H1에 따라 두 결과 화면(빠른 확인 요약, 천천히 들여다보기 요약) 맨 아래에 한 줄을 두었다. 영어 화면에서는 그 바로 아래에 `enOnly.draftNote`가 붙는다. 기관 이름은 영어 위기 카드(`crisis.lifeline109`, `crisis.mental1577`)에 이미 쓰는 이름을 그대로 썼다.

| # | 칸 | 키 | 한국어 | 영어 초안 | 상태 |
|---|---|---|---|---|---|
| 11 | 결과 화면 도움 한 줄 | `common.resultHelp` | 지금 많이 힘드시다면 혼자 견디지 않아도 돼요. 자살예방상담전화 {num109}, 정신건강 위기상담전화 {num1577}(24시간). 청소년은 {num1388}. | If things are very hard right now, you don’t have to get through it alone. In Korea: Suicide Prevention Counseling Line {num109}, Mental Health Crisis Counseling Line {num1577} (24 hours). For young people, {num1388}. | 검토 전 |

- 11: 「청소년은」은 영어 카드의 「Youth Counseling Line」을 다시 쓰지 않고 For young people로 했다. 한국어 문장이 기관 이름 없이 「청소년은 1388」로 짧게 쓰기 때문이다.

## 2026-11-15 · 「지난 기록」 목록 아래 상담자 안내 한 줄 (초안)

마친 기록이 3개 이상일 때만 목록 아래, 「힘들 때 연락할 곳」 줄 위에 나온다. 영어 화면에서는 그 바로 아래에 `enOnly.draftNote`가 붙는다. `{counselor}`에는 첫 화면 「위기는 아니지만」 단락으로 돌아가는 단추가 들어간다.

| # | 칸 | 키 | 한국어 | 영어 초안 | 상태 |
|---|---|---|---|---|---|
| 12 | 지난 기록 상담자 한 줄 | `records.withCounselor` | 기록이 몇 번 쌓였어요. 비슷한 날이 이어지거나 혼자 보기 버겁다면, 이 기록을 내려받아 {counselor}와 함께 보는 방법도 있어요. | You’ve saved a few entries. If similar days keep coming, or the entries feel heavy to look at alone, you can export them to a file and go over them with {counselor}. | 검토 전 |
| 13 | 지난 기록 상담자 한 줄 | `records.withCounselorWord` | 상담자 | a counselor | 검토 전 |

- 12: 지시문 영어 문장의 「records」를 「entries」로 바꿨다. 영어 화면은 기록을 모두 entries로 부르고, `tests/i18n-en-review.test.ts`가 records를 막는다. 「You’ve」의 따옴표는 다른 영어 문장처럼 굽은 따옴표다.

## 2026-11-17 · 야간 정리(검토 전 문장의 문법·용어)

상태는 모두 「검토 전」 그대로다. 위 표의 영어 초안 칸을 바꾼 문장으로 고쳐 두었다.

- 1: 「the author」를 「the maker」로. 영어 화면은 만든 사람을 모두 maker로 부른다(FAQ 「Can the maker see my entries?」, 잠금 경고, 9번 atlasLead). author는 연구 설명(about.refs)의 논문 저자에 쓰여 헷갈릴 수 있다.
- 3: 「fill in an entry for them」의 them이 같은 문장 안에 가리킬 말이 없어 「fill in entries on the client’s behalf」로. 뜻(대신 적기)은 같다.
- 12: 「download them」을 「export them to a file」로. 영어 화면의 단추는 「Export to a file」이고, 저장 안내·FAQ도 export로 쓴다. 한국어 「내려받아」의 뜻은 같다.
## 2026-11-17 · 시연 전 위기 카드 · 바닥글 (초안)

11/18 시연 전 점검(임상심리학자 관점)에 따라 한국어와 함께 바꾸거나 더했다. 영어 위기 카드는 끝에, 바닥글은 새 줄 바로 뒤에 `enOnly.draftNote`가 붙는다.

| # | 칸 | 키 | 한국어 | 영어 초안 | 상태 |
|---|---|---|---|---|---|
| 14 | 위기 카드 | `crisis.emergency` | 몸을 다쳤거나 지금 당장 위험하다면, 또는 누군가 다칠 것 같다면 <b>119</b>(구급)나 <b>112</b>(경찰)에 바로 전화하세요. | If you are physically hurt or in danger right now, or someone may get hurt, call <b>119</b> (ambulance) or <b>112</b> (police) right away. | 검토 전 |
| 15 | 위기 카드 | `crisis.lifeline109` | 자살예방상담전화 (24시간) | Suicide Prevention Counseling Line (Korea) (24 hours) | 검토 전 |
| 16 | 위기 카드 | `crisis.mental1577` | 정신건강 위기상담전화 (24시간) | Mental Health Crisis Counseling Line (Korea) (24 hours) | 검토 전 |
| 17 | 바닥글 | `shell.aiNote` | 화면의 글은 AI(Claude)와 함께 썼고, 만든 사람이 확인합니다. | The text on these screens was written with AI (Claude), and the maker checks it. | 검토 전 |

- 14: 지시문 영어는 「If you are hurt」였지만, 2026-10-19 검토에서 「몸을 다쳤거나」를 마음의 상처와 구별하려고 넣은 physically를 그대로 두었다.
- 15–16: 한국어 이름은 바꾸지 않았다. (24 hours)는 한국어 (24시간)에 맞춰 그대로 두고 그 앞에 (Korea)를 더했다.

## 2026-11-19 · 6단계 「다음」 옆 안내 한 줄 (초안)

11/25 시연 전 390px 점검에서, 6단계에서 위 질문만 고르면 「다음」이 꺼진 이유가 보이지 않았다. 두 질문 중 하나만 고른 동안 「다음」 바로 위에 한 줄이 나오고, 영어는 그 뒤에 `enOnly.draftNote`가 붙는다.

| # | 화면 | 키 | 한국어 | 영어 초안 | 상태 |
|---|---|---|---|---|---|
| 18 | 6단계 도움 여부 | `outcome.pickBelowToo` | 아래 질문도 하나 골라 주세요. 건너뛰어도 됩니다. | Please choose one answer below as well. You can also skip this step. | 검토 전 |
| 19 | 6단계 도움 여부 | `outcome.pickAboveToo` | 위 질문도 하나 골라 주세요. 건너뛰어도 됩니다. | Please choose one answer above as well. You can also skip this step. | 검토 전 |

## 2026-11-19 · 「나눠 적기」 아래 세 줄과 이어 본 문장 (초안)

「누군가에게 표현할 준비하기」에서 「사실 / 내 느낌 / 원하는 것을 나눠 적기」를 고르면 그 아래에 열리는 영역이다(app/say-it.tsx). 한국어도 모두 임시 문구이고, 영어는 영역 맨 끝에 `enOnly.draftNote`가 붙는다. 영어 화면에는 말투 단추가 없다. 영어에는 반말과 높임말의 끝맺음 차이가 없어서다. 그래서 22–24는 화면에 나오지 않고, `sayIt.said.polite.*` 네 줄은 `sayIt.said.casual.*`과 같은 문장이다.

| # | 화면 | 키 | 한국어 | 영어 초안 | 상태 |
|---|---|---|---|---|---|
| 20 | 세 줄 영역 | `sayIt.hint` | 이 기록에 적어 둔 말을 먼저 넣어 두었어요. 고쳐도, 지워도 돼요. | The words from this entry are filled in to start with. You can change them or clear them. | 검토 전 |
| 21 | 세 줄 이름 | `sayIt.fact` · `sayIt.feel` · `sayIt.want` | 사실 · 내 느낌 · 원하는 것 | What happened · How I felt · What I wanted | 검토 전 |
| 22 | 말투 단추 이름 | `sayIt.tone` | 말투 | Tone | 검토 전 (화면에 없음) |
| 23 | 말투 단추 | `sayIt.casual` | 편하게 | Plain | 검토 전 (화면에 없음) |
| 24 | 말투 단추 | `sayIt.polite` | 높여서 | Polite | 검토 전 (화면에 없음) |
| 25 | 빈 줄 안내 | `sayIt.factPlaceholder` | 있었던 일을 한 줄로. 비워 둬도 돼요. | What happened, in one line. Leaving it empty is fine. | 검토 전 |
| 26 | 빈 줄 안내 | `sayIt.feelPlaceholder` | 그때 마음에 가까운 말. 비워 둬도 돼요. | A word close to how it felt. Leaving it empty is fine. | 검토 전 |
| 27 | 빈 줄 안내 | `sayIt.wantPlaceholder` | 바랐던 것이나 중요했던 것. 비워 둬도 돼요. | What I hoped for, or what mattered to me. Leaving it empty is fine. | 검토 전 |
| 28 | 가져온 곳 | `sayIt.fromRecord` | 기록의 「{name}」에서 | From “{name}” in this entry | 검토 전 |
| 29 | 가져온 곳 | `sayIt.typed` | 직접 적음 | Written here | 검토 전 |
| 30 | 말풍선 이름 | `sayIt.saidName` | 이어 본 문장 | Put together | 검토 전 |
| 31 | 말풍선(세 줄이 모두 빔) | `sayIt.saidEmpty` | 세 줄 가운데 적은 것만 여기에 이어져요. | Only the lines with something in them are put together here. | 검토 전 |
| 32 | 문장 틀 | `sayIt.said.casual.fact` | 있었던 일은 “{fact}”. | “{fact}” is what happened. | 검토 전 |
| 33 | 문장 틀 | `sayIt.said.casual.feelThen` | 그때 내 마음은 “{feel}”에 가까웠고, | At the time, “{feel}” was close to how I felt, and | 검토 전 |
| 34 | 문장 틀 | `sayIt.said.casual.feelLast` | 그때 내 마음은 “{feel}”에 가까웠어. | At the time, “{feel}” was close to how I felt. | 검토 전 |
| 35 | 문장 틀 | `sayIt.said.casual.want` | 나한테 중요했던 건 “{want}”이었어/였어. | “{want}” was what mattered to me. | 검토 전 |
| 36 | 단추 위 한 줄 | `sayIt.notSent` | 이 문장은 어디에도 보내지지 않아요. 보낼지, 누구에게 보낼지는 직접 정해요. | This sentence is not sent anywhere. Whether to send it, and to whom, is yours to decide. | 검토 전 |
| 37 | 단추 | `sayIt.copy` · `sayIt.copied` | 복사 · 복사됨 | Copy · Copied | 검토 전 |
| 38 | 복사가 안 될 때 | `sayIt.copyFailed` | 복사하지 못했어요. 문장을 길게 눌러 직접 복사할 수 있어요. | It could not be copied. You can select the sentence and copy it yourself. | 검토 전 |
| 39 | 단추 | `sayIt.hold` | 지금은 말하지 않기 | Not saying it for now | 검토 전 |
| 40 | 단추 뒤 한 줄 | `sayIt.held` | 괜찮아요. 여기 적은 것은 남지 않아요. | That’s fine. What you wrote here is not kept. | 검토 전 |

- 32–35: 영어 틀은 닫는 따옴표 바로 뒤에 쉼표나 마침표가 오지 않게 짰다. 미국식 표기는 그 부호를 따옴표 안에 넣는데(`tests/i18n-en-draft.test.ts`), 그러면 사용자가 적은 말 안에 부호가 들어가기 때문이다. 주어는 사용자가 적은 말에 두었다(design.md §9).
- 28: `{name}`에는 화면이 이미 쓰는 이름이 들어간다. `summary.context`(Situation), `summary.words`(Words that came close), `summary.concerns`(What mattered), 빠르게 살펴보기만 한 기록은 `recordDetail.quickContext`(What happened then).

## 2026-11-24 · 야간 정리(검토 전 문장의 문법·용어)

상태는 모두 「검토 전」 그대로다. 위 표의 영어 초안 칸을 바꾼 문장으로 고쳐 두었다. 한국어와 뜻은 같다.

- 5: 「choosing by the other person’s reaction」을 「choosing based on …」으로. by만으로는 「기준으로」가 잘 읽히지 않는다.
- 9: 주어가 두 개의 how·what 절이 쉼표로만 이어져 있어 단수 is와 맞지 않았다. 「Material on how …, including what … and where they disagree, is being collected」로. 「모으고 있습니다(작업 중)」에 맞춰 진행형으로 했다.
- 12: 「or they feel heavy」의 they가 days인지 entries인지 헷갈려서 「or the entries feel heavy」로.
- 18–19: 「You can also skip.」은 무엇을 건너뛰는지 없어서 「You can also skip this step.」으로. 한국어 「건너뛰어도 됩니다」는 이 단계를 건너뛰는 「Skip」 단추를 가리킨다.
- 33–34: 「Back then」은 오래전 일로 읽히기 쉬워 한국어 「그때」에 가까운 「At the time」으로.

## 2026-12-08 · 야간 정리(검토 전 문장의 문법·용어)

상태는 모두 「검토 전」 그대로다. 위 표의 영어 초안 칸을 바꾼 문장으로 고쳐 두었다. 한국어와 뜻은 같다.

- 6: 「needs improving anywhere」의 anywhere가 문장 끝에 붙어 어색해서 「If any part of the word list, the wording or the safety information needs improving」으로. 한국어 「개선이 필요한 곳이 있으면」의 「곳」을 any part로 옮겼다.
- 17: 「checked by the maker」는 다 확인을 마친 것으로 읽히는데, 바로 아래에 「Draft, not yet reviewed by the maker.」가 붙어 서로 어긋났다. 한국어 「확인합니다」(지금도 하는 일)에 맞춰 「and the maker checks it」으로. 주장을 낮추는 쪽이다.
- 27: 줄 이름은 「What I wanted」, 이어 본 문장은 「was what mattered to me」로 모두 I인데 빈 줄 안내만 you였다. 「What I hoped for, or what mattered to me」로 맞췄다.
