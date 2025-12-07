export function numberCheck(number) {
  if (number > 0) {
    return "Bu son musbat";
  } else if (number < 0) {
    return "Bu son manfiy";
  } else {
    return "Bu son 0 yani neytral";
  }
}
export function EvenOdd(number) {
  if (number % 2 == 0) {
    return "Bu son juft";
  } else {
    return "Bu son toq";
  }
}
export function AgeCheck(age) {
  if (age < 0) {
    return "Bunday yosh yoq";
  } else if (age >= 18) {
    return "Siz 18 yoshdan katta siz";
  } else {
    return `Siz 18 yoshdan kichikina siz sizga 18ga yana ${18 - age} yil`;
  }
}
export function BiggestNumber(num1, num2) {
  if (num1 > num2) {
    return `Birinchi son katta ${num1}`;
  } else if (num2 > num1) {
    return `Ikkinchi son katta ${num2}`;
  } else {
    return "Sonlar teng";
  }
}
export function Degree(degree) {
  if (degree < 0) {
    return "Sovuq";
  } else {
    return "Issiq";
  }
}
export function PasswordCreator(passwords) {
  return passwords[Math.floor(Math.random() * passwords.length)];
}
export function PasswordCheck(user_password) {
  let password = PasswordCreator([
    "12345678",
    "array",
    "JAvaScriPt",
    "123456789",
    "hasanaka_best",
    "who_decided_that",
    "Anigilation",
  ]);

  if (user_password === password) {
    return "Siz kiritgan parol togri";
  } else {
    return `Siz kiritgan parol notog'ri tog'ri parol ${password}`;
  }
}
export function BallCheck(bal) {
  if (bal >= 60) {
    return "Siz otingiz";
  } else {
    return "Siz yeqildingiz";
  }
}