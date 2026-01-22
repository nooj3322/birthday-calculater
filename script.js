function checkBirthday() {
  let dob = document.getElementById("dob").value;
  if (dob === "") return;

  let today = new Date();
  today.setHours(0, 0, 0, 0);

  let birthDate = new Date(dob);

  let birthdayThisYear = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );

  let result = document.getElementById("result");
  let days;

  if (today.getTime() === birthdayThisYear.getTime()) {
    result.innerHTML = "🎉 Today is your Birthday";
  }
  else if (today > birthdayThisYear) {
    days = Math.floor(
      (today - birthdayThisYear) / (1000 * 60 * 60 * 24)
    );
    result.innerHTML = days + " days ho gaye";
  }
  else {
    days = Math.floor(
      (birthdayThisYear - today) / (1000 * 60 * 60 * 24)
    );
    result.innerHTML = days + " days baqi hain";
  }
}



