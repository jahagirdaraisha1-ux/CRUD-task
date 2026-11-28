const cl = console.log;

const stdForm = document.getElementById('stdForm');
const fnameControl = document.getElementById('fname');
const lnameControl = document.getElementById('lname');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const ageControl = document.getElementById('age');
const genderControl = document.getElementById('Gender');
const BGroupControl = document.getElementById('BGroup');
const Student = document.getElementById('Student');
const submitbtn = document.getElementById('addstdBtn');
const button = document.getElementById('updatestdBtn');


let stdArr = [
    {
        fname: 'param',
        lname: 'sharma',
        email: 'param@gmail.com',
        contact: 9876545689,
        age: 22,
        Gender: 'Male',
        BGroup: 'A+',
        stdId: 123
    },
    {
        fname: 'sachin',
        lname: 'Tendulkar',
        email: 'sachinT@gmail.com',
        contact: 8743245789,
        age: 28,
        Gender: 'Male',
        BGroup: 'B+',
        stdId: 124
    },
    {
        
    fname: 'amit',
    lname: 'goyel',
    email: 'amit@gmail.com',
    contact: 9876543210,
    age: 25,
    Gender: 'male',
    BGroup: 'A+',
    stdId: 125
    
    },
    {
        
    fname: 'Rahul',
    lname: 'sharma',
    email: 'rahul@gmail.com',
    contact: 9876543210,
    age: 20,
    Gender: 'male',
    BGroup: 'B+',
    stdId: 126
    },
    {
        
    fname: 'sumit',
    lname: 'kadam',
    email: 'sumit@gmail.com',
    contact: 9876543210,
    age: 22,
    Gender: 'male',
    BGroup: 'A+',
    stdId: 127
    
    
    }
    
];

function createtable(arr) {
    let result = "";
    arr.forEach((std, i) => {
        result += `
           <tr id="${std.stdId}">
    
              <td>${i + 1}</td>
        
              <td>${std.fname}</td>
              <td>${std.lname}</td>
              <td>${std.email}</td>
              <td>${std.contact}</td>
              <td>${std.age}</td>
              <td>${std.Gender}</td>
              <td>${std.BGroup}</td>
              
              <td>
                 <button class="btn btn-sm btn-primary" data-id="${std.stdId}" onclick="onEdit(this)">
                 <i class="fa-solid fa-pen-to-square"></i>
                 </button>
              </td>
              <td>
                 <button class="btn btn-sm btn-danger" data-id="${std.stdId}" onclick="onRemove(this)">                 
                 <i class="fa-solid fa-trash"></i>
                 </button>
              </td>
              </tr>
              `;

               
    });

    Student.innerHTML = result;
   
}

createtable(stdArr);


function onStdAdd(eve) {
    eve.preventDefault();
    let stdObj = {
        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        age: ageControl.value,
        Gender: genderControl.value,
        BGroup: BGroupControl.value,
        // stdID: Date.now()
    }

    stdArr.push(stdObj);
    // console.log(stdObj);
    console.log(stdArr);
    // cl(stdArr[0]);
    createtable(stdArr);
    stdForm.reset();
}

function onEdit(ele) {
    console.log(ele)
    let Edit_ID = ele.getAttribute('data-id')
    console.log(Edit_ID)
    let Edit_OBJ = stdArr.find(t => {return t.stdId == Edit_ID;});
    console.log(Edit_OBJ)
   
        fnameControl.value = Edit_OBJ.fname;
        lnameControl.value = Edit_OBJ.lname;
        emailControl.value = Edit_OBJ.email;
        contactControl.value = Edit_OBJ.contact;
        ageControl.value = Edit_OBJ.age;
        genderControl.value = Edit_OBJ.Gender;
        BGroupControl.value = Edit_OBJ.BGroup;

        stdForm.setAttribute('edit-id', Edit_ID);

        submitbtn.classList.add('d-none')
        button.classList.remove('d-none')

}

function onstdUpdate(){
    let update_ID = stdForm.getAttribute('edit-id');
    let updated_OBJ = {
       fname: fnameControl.value,
       lname: lnameControl.value,
       email: emailControl.value,
       contact: contactControl.value,
       age: ageControl.value,
       Gender: genderControl.value,
       BGroup: BGroupControl.value,
       
    }
    let getIndex = stdArr.findIndex(t => {
        return t.stdId == update_ID
    })
    stdArr[getIndex] = updated_OBJ
    createtable(stdArr)
    stdForm.reset()
    submitbtn.classList.remove('d-none'),
    button.classList.add('d-none')
    console.log(updated_OBJ)
}

function onRemove(ele){
    let getConfirm = confirm(`Are you sure?`);
    if (getConfirm){
    let REMOVE_ID = ele.dataset.id;
    let removeIndex = stdArr.findIndex(t => t.stdId == REMOVE_ID)
    stdArr.splice(removeIndex,1)

    let li = document.getElementById(REMOVE_ID)
    li.remove()
    createtable(stdArr);
   }
}

stdForm.addEventListener('submit',onStdAdd);
button.addEventListener('click', onstdUpdate);



