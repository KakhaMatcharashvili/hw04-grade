const score = 90 ;
let grade;

if(score >= 91){
    grade = "A";
}else if(score >= 81){
    grade = "B";
}else if(score >= 71){
    grade = "C";
}else if(score >= 61){
    grade = "D";
}else if(score >= 50){
    grade = "E";
}else{
    grade = "Failed"
}

const result = score >= 51 ? "passed" : "not passed";

switch (grade) {
    case "A":
        console.log("შესანიშნავი შედეგი!");
        break;
    case "B":
        console.log("ძალიან კარგი!");
        break;
    case "C":
        console.log("კარგი შედეგია!");
        break;
    case "D":
        console.log("ჩააბარე, მაგრამ მეტი ივარჯიშე!");
        break;
    case "F":
        console.log("სამწუხაროდ, ვერ ჩააბარე.");
        break;
    default:
        console.log("არაა, სწორად შესრულებული");
}


console.log(`ქულა:   ${score}
             შეფასება: ${grade}
             შედეგი:  ${result}`)