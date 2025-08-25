let input = document.getElementById('input');
let info = document.querySelector('.info-text');
let title= document.querySelector('.title');
let meaning = document.querySelector('.meaning');
let meaning_con = document.querySelector('.meaning-container');
let audio = document.querySelector('audio');

input.addEventListener('keyup', (event) => {

  //console.log(event.key);
  //console.log(event.target.value);
  if(event.target.value && event.key ==="Enter"){
    fetchAPI(event.target.value);
     //input.value= '';
  }
  
});


async function fetchAPI(word){

  try{
    info.style.display = "block";  //block mean visible and none mean invisible
    meaning_con.style.display = 'none';
    info.innerText = `Searchinng the meaning of ${word}`;
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

    const result = await fetch(url).then((res) => {
      return res.json();
    });

    if(result.title){
      meaning_con.style.display = "block";
      info.style.display = "none";
      title.innerHTML= word;
      meaning.innerHTML = 'Word not found in dictionary!';
      audio.style.display = "none";
    }

    else{
      
      info.style.display = "none";
      meaning_con.style.display = "block";
      title.innerHTML= result[0].word;
      meaning.innerHTML = result[0].meanings[0].definitions[0].definition;

      if(result[0].phonetics[0].audio || result[0].phonetics[1].audio  || result[0].phonetics[2].audio){
        audio.src = result[0].phonetics[0].audio || result[0].phonetics[1].audio || result[0].phonetics[2].audio;
        audio.style.display = " block";
        audio.style.display = "inline-flex"
      }
      else{
        audio.style.display = " none";
      }
      
    }


    console.log(result);
  }
  catch(err){
    console.log(err);
    info.innerText = 'An error occured. Please try later!';
  }
  
}