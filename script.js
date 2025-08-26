/* Selections */
const birthdateInput = document.querySelector("#birthdate")
const submitBtn = document.querySelector("#submit-birthdate")
const consoleH2 = document.querySelector("#console")

/* Functions */
function calcAge(dateTxt) {
  [year, month, day] = dateTxt.split('-')
  const now = new Date()
  let alreadyBirthday = false
  if (now.getMonth() + 1 >= Number(month)) {
    if (now.getDate() >= Number(day)) {
      alreadyBirthday = true
    }
  }
  
  let age = now.getFullYear() - Number(year)
  if (!alreadyBirthday) { age -= 1 }
  return age
}

function showAge(age) {
  consoleH2.textContent = `You have ${Number(age)} years`
}

/* Events */
submitBtn.addEventListener("click", () => {
  const birthdate = birthdateInput.value
  const age = calcAge(birthdate)
  showAge(age)
})