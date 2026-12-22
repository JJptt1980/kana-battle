const KANA = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn'
  .split(' ').map(s => ({ k: s[0], r: s.slice(1) }));
const KATA = KANA.map(o => ({ k: String.fromCharCode(o.k.charCodeAt(0) + 96), r: o.r }));
// 傷害：普攻 15、連打 40、大絕 70；能力 buff 乘上去（一打三也打得死人，12-16 調）
function calcDamage({ ult = false, rush = false, buff = 1 }) {
  return (ult ? 70 : rush ? 40 : 15) * buff;
}
if (typeof module !== 'undefined') module.exports = { KANA, KATA, calcDamage };
const HANGUL = '가ga 나na 다da 라ra 마ma 바ba 사sa 자ja 차cha 카ka 타ta 파pa 하ha 아a 야ya 어eo 여yeo 오o 요yo 우u 유yu 으eu 이i 애ae 에e 외oe 위wi 의ui 와wa 워wo 까kka 따tta 빠ppa 싸ssa 짜jja 앙ang 쌍ssang 안an 알al 암am 압ap 각gak 강gang 산san 한han 물mul 밥bap'
  .split(' ').map(s => ({ k: s[0], r: s.slice(1), lang: 'ko-KR', say: s[0] }));
const KK = [['æ','cat'],['e','cake'],['ɪ','sit'],['i','see'],['ɛ','bed'],['ɑ','hot'],['o','go'],['ʌ','cup'],['u','food'],['ʊ','book'],['ɔ','dog'],['ə','about'],['θ','think'],['ð','this'],['ʃ','she'],['ʒ','vision'],['tʃ','chair'],['dʒ','jump'],['ŋ','sing'],['aɪ','five'],['aʊ','cow'],['ɔɪ','boy']]
  .map(([k, w]) => ({ k: '[' + k + ']', r: w, lang: 'en-US', say: w }));
