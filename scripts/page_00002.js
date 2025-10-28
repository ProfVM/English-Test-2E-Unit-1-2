//=========================================
// File name: page_NNNNN.js
//-----------------------------------------
// Project : QuizFaber 4.1.9
// Licence : GNU General Public License v3.0
// Author  : Luca Galli
// Email   : info@quizfaber.com
//-----------------------------------------
// Script for NNNNN-th question
//=========================================



$(document).ready(function ()
{
	const questionIndex = 1;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	
});

$(window).on("beforeunload", function ()
{
	PageUnload();
	window.scrollTo(0, 0);
});

$(window).on("scroll", function ()
{
	PageOnScroll();
});


/* Code generated function */
function InitQuestion2()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 1;
    var weight = DecodeNumber('h9m4TuVaZJM=', 176, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('h9m4TuVaZJM=', 176, -1000, 1000),DecodeDecimal('oYgDS+UBd9Y=', 176, -1000, 1000),DecodeDecimal('oYgDS+UBd9Y=', 176, -1000, 1000));
    question.num = 2;
    question.answers.length = 0;
    question.shortTextQuestion = "2.Complete the rules Fill in the blanks to complete the general rules.";
    question.noChoice = false;
    choice = $('#idGap2_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0L4i/rEoDbo='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap2_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('hNf8HPKCK/8='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap2_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('g3KYEktYIEA='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap2_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('dIcD7btxDyM='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap2_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('sw6LV0zM6Do='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap2_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('8ECqXWaEJTw='));
    valuation[1] = unescape(DecodeString('ryvMlnoUxbE='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap2_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('8ECqXWaEJTw='));
    valuation[1] = unescape(DecodeString('ryvMlnoUxbE='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    return question;

}


/* Code generated function */
function ClearQuestion2()
{
    ClearFillTheGap(2,0);
    ClearFillTheGap(2,1);
    ClearFillTheGap(2,2);
    ClearFillTheGap(2,3);
    ClearFillTheGap(2,4);
    ClearFillTheGap(2,5);
    ClearFillTheGap(2,6);

}






