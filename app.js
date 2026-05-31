const Title_Input = document.getElementById('notestitle');
const Content_Input = document.getElementById('notecontent');
const save = document.getElementById('Save');
const notes_Area = document.querySelector('#NotesContainer');
const next=document.getElementById('Nextbutton');
const prev=document.getElementById('prevBtn');
let Curr_Page=1;

let notes_Array=[];
const data=localStorage.getItem('notes');
    if (data===null){
        notes_Array=[];
    }
    else{
        notes_Array=JSON.parse(data);
    }

function Display() {
    if (notes_Array.length === 0){
        notes_Area.innerHTML = `
            <p >
                No notes available
            </p>`;
    }
    else{
        document.getElementById('Pageinfo').innerText = 'Page ' + Curr_Page;
        notes_Area.innerHTML = ''; 
        let index = (Curr_Page - 1) * 5;
        let current_array = notes_Array.slice(index, index + 5);
        current_array.forEach(function(note) {
                const noteElement = document.createElement('div');
                noteElement.classList.add('note-card'); 
                let time = new Date(note.id).toLocaleString();
                noteElement.innerHTML = `
                    <h3>${note.title}</h3>
                    <p>${note.content}</p>
                    <small> Created :${time} </small>
                `;
                notes_Area.appendChild(noteElement);
            
        });
    }
}
Display();
function save_Click() {
    const title = Title_Input.value;
    const content = Content_Input.value;

    if (title.trim() !== '' && content.trim() !== '') { 
        const newNote = {
            id: Date.now(), 
            title: title,
            content: content, 
        };
        notes_Array.unshift(newNote);
        localStorage.setItem('notes', JSON.stringify(notes_Array));
        Title_Input.value = '';
        Content_Input.value = '';
        console.log("Note saved successfully!", notes_Array);
        Display();
    } else {
        console.warn("Title/content is missing.");
    }
}
function next_click() {
    let array_size = notes_Array.length;
    let total_pages = Math.ceil(array_size / 5);
    if (Curr_Page < total_pages) {
        Curr_Page = Curr_Page + 1; 
        Display();                 
        
    } else {
        console.log("Maximum page reached");
    }
}
function prev_click() {
    if (Curr_Page > 1) {
        
        Curr_Page = Curr_Page - 1; 
        Display();                 
        
    } else {
        console.log("Already on page 1");
    }
}

prev.addEventListener('click', prev_click);
save.addEventListener('click', save_Click);
next.addEventListener('click',next_click);