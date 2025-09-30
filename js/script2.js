var title = document.getElementById("title");
var blogtext = document.getElementById("blogtext");
var blogdata = document.getElementById("blogdata");
const exampleModal = document.getElementById('exampleModal');

function addBlog(){
    let data = JSON.parse(localStorage.getItem("blog")) || [];
    data.push({
        'title':title.value,
        'blogtext':blogtext.value
    });

    localStorage.setItem("blog", JSON.stringify(data));
    title.value = "";
    blogtext.value= "";
    let modal = bootstrap.Modal.getInstance(document.getElementById("exampleModal"));
    modal.hide();
    // window.alert("Blog added Successfully..!!");
    loadData();
}

// load data
let i;
function loadData(){
    let data = JSON.parse(localStorage.getItem("blog")) || [];
    blogdata.innerHTML="";
    for(i=0; i<data.length; i++){
        blogdata.innerHTML += `
            <div class="col-sm-4 mt-5">
                <div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">${data[i].title}</h5>
                    <p class="card-text">${data[i].blogtext}</p>
                    <a href="#" onclick="editBlog(${i})" class="btn btn-primary">Edit</a>
                    <a href="#" onclick="delBlog(${i})" class="btn btn-danger">Delete</a>
                </div>
                </div>
            </div>`;
    }
}

loadData();

function delBlog(delindex){
    // alert(i);
    let data = JSON.parse(localStorage.getItem("blog")) || [];
    data.splice(delindex,1);
    localStorage.setItem("blog", JSON.stringify(data));
    alert("Blog deleted Successfully!!");
    loadData();
}

let editindex=null;
function editBlog(index){
    let data = JSON.parse(localStorage.getItem("blog")) || [];
    editindex = index;
    title.value = data[index].title;
    blogtext.value = data[index].blogtext;
    let modal = new bootstrap.Modal(document.getElementById("exampleModal"));
    modal.show();
    document.getElementById("updateBtn").style.display = "inline-block";
    document.getElementById("addBtn").style.display = "none";
}

function updateBlog(){
    let data = JSON.parse(localStorage.getItem("blog")) || [];
    data[editindex] = {
    'title': title.value,
    'blogtext': blogtext.value
    };
    localStorage.setItem("blog", JSON.stringify(data));
    title.value = "";
    blogtext.value= "";
    let modal = bootstrap.Modal.getInstance(document.getElementById("exampleModal"));
    modal.hide();
    window.alert("Blog Updated Successfully..!!");
    document.getElementById("updateBtn").style.display = "none";
    document.getElementById("addBtn").style.display = "inline-block";
    loadData();
}

exampleModal.addEventListener('hidden.bs.modal', event => {
  title.value = "";
  blogtext.value = "";
  
  editindex = null; 

  document.getElementById("updateBtn").style.display = "none";
  document.getElementById("addBtn").style.display = "inline-block";
});
