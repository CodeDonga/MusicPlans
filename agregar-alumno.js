const btn = document.querySelector('.btn-save-student')

btn.addEventListener('click', function(event){
  const element = event.target

  const name = document.querySelector('#name').value
  const instrument = document.querySelector('.btn-instrument.selected').value 
  const day = document.querySelector('#day').value
  const time = document.querySelector('#time').value

  const newStudent = {
    name,
    instrument,
    day,
    time
  }

  const savedStudents = localStorage.getItem('alumnos')
  const students = savedStudents ? JSON.parse(savedStudents) : []

  students.push(newStudent)

  localStorage.setItem('students', JSON.stringify(students))

})