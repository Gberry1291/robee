var turnplayer="X";
// this is the model of the board.
var gameboard={0:"",1:"",2:"",3:"",4:"",5:"",6:"",7:"",8:""};
var gameover=false;

// this is an array of the cells in the view.
var cells=document.querySelectorAll(".cell");

// Add click event listeners to each cell
cells.forEach(cell=>{
    cell.addEventListener("click",()=>{

        // cell.dataset.index comes from the html: ( each cell has one example data-index="0")
        // gameboard[cell.dataset.index] checks the status of the model above. ( example: gameboard[0] )
        // if the cell is empty in the above model, it continues. else alerts
        if(gameboard[cell.dataset.index]=="" && !gameover){

            // this updates the model with the turnplayer value from above. example: gameboard[0]="X"
            gameboard[cell.dataset.index]=turnplayer;

            // updateboard then updates the view based on the model.
            updateBoard();
            // changeTurn updates the turn player.
            changeTurn();

        }else{
            alert("Cell is already occupied!");
            return;
        }
    });
});


// this is the controller that updates the view based on the model.
function updateBoard(){
    cells.forEach(cell=>{
        cell.textContent=gameboard[cell.dataset.index];
    });
}

// this function changes the turn player and updates the view to show the current player.
function changeTurn(){

    // this is a ternary operator that changes the turnplayer variable. if turnplayer is "X", it changes to "O". else it changes to "X".
    // it's a shorter way of writing an if statement. exactly the same as this:
    // if(turnplayer==="X"){
    //     turnplayer="O";
    // }else{
    //     turnplayer="X";
    // }
    turnplayer=turnplayer==="X"?"O":"X";

    // this updates the view with the turnplayer variable
    document.getElementById("current-player").textContent=turnplayer;
}

function checkWin(){

    // this part is for you to do. if you need help you can ask me. but try to implement the win checking logic yourself first.
    // good luck!

}