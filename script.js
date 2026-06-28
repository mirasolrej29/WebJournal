function toggleContent(contentID, buttonID) {

    const content = document.getElementById(contentID);
    const button = document.getElementById(buttonID);


    if (content.style.maxHeight) {

        content.style.maxHeight = null;
        content.style.opacity = "0";
        
        setTimeout(() => {
            content.style.display = "none";
        }, 300);


        button.innerHTML = "<b>READ MORE »</b>";

    } 
    
    else {

        content.style.display = "block";


        setTimeout(() => {

            content.style.maxHeight = content.scrollHeight + "px";
            content.style.opacity = "1";

        }, 10);


        button.innerHTML = "<b>READ LESS «</b>";

    }

}



/* IT INTERNSHIP */
function showMore(){

    toggleContent(
        "moreContent",
        "readMoreBtn"
    );

}



/* SELF DEVELOPMENT */
function showWorkMore(){

    toggleContent(
        "workMore",
        "workBtn"
    );

}



/* DAY TO DAY EXPERIENCE */
function showDayMore(){

    toggleContent(
        "dayMore",
        "dayBtn"
    );

}