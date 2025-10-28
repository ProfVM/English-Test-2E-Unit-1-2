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
	const questionIndex = 0;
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
function InitQuestion1()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 0;
    var weight = DecodeNumber('1NsJ9ToA6NY=', 417, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('1NsJ9ToA6NY=', 417, -1000, 1000),DecodeDecimal('jtfONSjALQ8=', 417, -1000, 1000),DecodeDecimal('jtfONSjALQ8=', 417, -1000, 1000));
    question.num = 1;
    question.answers.length = 0;
    question.shortTextQuestion = "1. Complete the rules Fill in the blanks to complete the general rules.";
    question.noChoice = false;
    choice = $('#idGap1_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('jBxnkpl2TBc='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap1_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('kjTxE+256iKeAwjz'));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap1_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('g6WOhN6hPDMbyRidj4YseQ=='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap1_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('hkVqqKIB1lI='));
    valuation[1] = unescape(DecodeString('MCsR2hxqQ6w='));
    valuation[2] = unescape(DecodeString('bV/vIbxvTXQ='));
    valuation[3] = unescape(DecodeString('ryvMlnoUxbE='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap1_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('hkVqqKIB1lI='));
    valuation[1] = unescape(DecodeString('MCsR2hxqQ6w='));
    valuation[2] = unescape(DecodeString('bV/vIbxvTXQ='));
    valuation[3] = unescape(DecodeString('ryvMlnoUxbE='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap1_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('hkVqqKIB1lI='));
    valuation[1] = unescape(DecodeString('MCsR2hxqQ6w='));
    valuation[2] = unescape(DecodeString('bV/vIbxvTXQ='));
    valuation[3] = unescape(DecodeString('ryvMlnoUxbE='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap1_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('hkVqqKIB1lI='));
    valuation[1] = unescape(DecodeString('MCsR2hxqQ6w='));
    valuation[2] = unescape(DecodeString('bV/vIbxvTXQ='));
    valuation[3] = unescape(DecodeString('ryvMlnoUxbE='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    return question;

}


/* Code generated function */
function ClearQuestion1()
{
    ClearFillTheGap(1,0);
    ClearFillTheGap(1,1);
    ClearFillTheGap(1,2);
    ClearFillTheGap(1,3);
    ClearFillTheGap(1,4);
    ClearFillTheGap(1,5);
    ClearFillTheGap(1,6);

}






