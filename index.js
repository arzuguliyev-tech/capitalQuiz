import pg from "pg";
import express from "express";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

let quiz,
    currentQuestion;

let score = 0;
let check = false;




app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));

const db = new pg.Client
(
    {
        user: "postgres",
        host: "localhost",
        database: "world",
        password: "arzu1234",
        port: 5432
    }
)

db.connect();


db.query("SELECT * FROM capitals", (err, res)=>
    {
            if(err)
                {
                    console.err("Errror executing this: " + err.stack);
                }
                else
                    {
                        quiz = res.rows;
                    }

    });



app.get("/", (req,res)=>
    {
        nextQuestion();
        res.render("index.ejs", {content: currentQuestion.country, totalScore: score, wrong: check});
    })



app.post("/submit", (req, res) => {

    const answer = req.body.answer.trim().toLowerCase();
        console.log(answer);

        if(answer === currentQuestion.capital.toLowerCase())
            {
                check = false;
                score++;
                res.redirect("/")

            }
            else
                {
                    check = true;
                    score = 0;
                    res.redirect("/")
                }



  
});


app.listen(port, ()=>
    {
        console.log(`Server working ong port: ${port}`);
    });




function nextQuestion()
{
    
    let searchIndex = Math.floor(Math.random() * quiz.length);
    currentQuestion = quiz[searchIndex]
}