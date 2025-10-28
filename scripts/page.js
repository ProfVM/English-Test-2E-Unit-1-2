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

var allInitQuestionFunctions = new Array (
    InitQuestion1,
    InitQuestion2,
    InitQuestion3,
    InitQuestion4,
    InitQuestion5,
    InitQuestion6,
    InitQuestion7,
    InitQuestion8,
    InitQuestion9,
    InitQuestion10,
);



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
    var weight = DecodeNumber('oPpcoobB0BM=', 956, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('dSOwaGzKM+A=', 956, -1000, 1000),DecodeDecimal('zNK4Vi565Ko=', 956, -1000, 1000),DecodeDecimal('zNK4Vi565Ko=', 956, -1000, 1000));
    question.num = 1;
    question.answers.length = 0;
    question.shortTextQuestion = "1. Complete the rules Fill in the blanks to complete the general rules.(7)";
    question.noChoice = false;
    choice = $('#idGap1_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ydtJU4Pr8xc='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap1_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('u8YorcfMuqjjAjjV'));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap1_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('KOSFG51DxO5JgQQmPQ2SGw=='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap1_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('+2ChahFlQdY='));
    valuation[1] = unescape(DecodeString('7myr22+tV24='));
    valuation[2] = unescape(DecodeString('D6++eSOnktY='));
    valuation[3] = unescape(DecodeString('UZAeg8UihlA='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap1_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('+2ChahFlQdY='));
    valuation[1] = unescape(DecodeString('7myr22+tV24='));
    valuation[2] = unescape(DecodeString('D6++eSOnktY='));
    valuation[3] = unescape(DecodeString('UZAeg8UihlA='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap1_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('+2ChahFlQdY='));
    valuation[1] = unescape(DecodeString('7myr22+tV24='));
    valuation[2] = unescape(DecodeString('D6++eSOnktY='));
    valuation[3] = unescape(DecodeString('UZAeg8UihlA='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap1_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(4);
    valuation[0] = unescape(DecodeString('+2ChahFlQdY='));
    valuation[1] = unescape(DecodeString('7myr22+tV24='));
    valuation[2] = unescape(DecodeString('D6++eSOnktY='));
    valuation[3] = unescape(DecodeString('UZAeg8UihlA='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    return question;

}
/* Code generated function */
function InitQuestion2()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 1;
    var weight = DecodeNumber('3ihO9s81Bpw=', 803, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('+m51Oky/1Qw=', 803, -1000, 1000),DecodeDecimal('Q3CGy4rXzec=', 803, -1000, 1000),DecodeDecimal('Q3CGy4rXzec=', 803, -1000, 1000));
    question.num = 2;
    question.answers.length = 0;
    question.shortTextQuestion = "2.Complete the rules Fill in the blanks to complete the general rules.(7)";
    question.noChoice = false;
    choice = $('#idGap2_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('fQQAQVhNPYk='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap2_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('THs5v4FRx7k='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap2_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ue52/ASKQNA='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap2_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('gwYG7aNybXc='));
    valuation[1] = unescape(DecodeString('+LfRtuV3+yI='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap2_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('2Z4PSAANDgU='));
    valuation[1] = unescape(DecodeString('xM3lmY4j848='));
    valuation[2] = unescape(DecodeString('UZAeg8UihlA='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap2_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('2Z4PSAANDgU='));
    valuation[1] = unescape(DecodeString('xM3lmY4j848='));
    valuation[2] = unescape(DecodeString('UZAeg8UihlA='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap2_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('2Z4PSAANDgU='));
    valuation[1] = unescape(DecodeString('xM3lmY4j848='));
    valuation[2] = unescape(DecodeString('UZAeg8UihlA='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    return question;

}
/* Code generated function */
function InitQuestion3()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 2;
    var weight = DecodeNumber('ykuAaCtyBeQ=', 171, 0, 99999);
    var numOfAnswers = 6;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('98cyikPVvGw=', 171, -1000, 1000),DecodeDecimal('dHUO5mNbt6k=', 171, -1000, 1000),DecodeDecimal('dHUO5mNbt6k=', 171, -1000, 1000));
    question.num = 3;
    question.answers.length = 0;
    question.shortTextQuestion = "3.Complete the rules Fill in the blanks to complete the general rules.(6)";
    question.noChoice = false;
    choice = $('#idGap3_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('v0v9RBncBR0='));
    valuation[1] = unescape(DecodeString('IwYjlDlsGMc='));
    valuation[2] = unescape(DecodeString('ujhdYq7ddag='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap3_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('U7+rPTUofbs='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap3_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('ydWWpcyz+C4taDFD'));
    valuation[1] = unescape(DecodeString('3fU+qwCWcoUlMt4s'));
    valuation[2] = unescape(DecodeString('1byzc+P9vfA='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap3_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('ydWWpcyz+C4taDFD'));
    valuation[1] = unescape(DecodeString('3fU+qwCWcoUlMt4s'));
    valuation[2] = unescape(DecodeString('1byzc+P9vfA='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap3_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('ydWWpcyz+C4taDFD'));
    valuation[1] = unescape(DecodeString('3fU+qwCWcoUlMt4s'));
    valuation[2] = unescape(DecodeString('1byzc+P9vfA='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap3_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('k0Vq6TPM9AQ='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    return question;

}
/* Code generated function */
function InitQuestion4()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 3;
    var weight = DecodeNumber('Nb2zKdX6TQw=', 181, 0, 99999);
    var numOfAnswers = 5;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('gym+GMpB1r8=', 540, -1000, 1000),DecodeDecimal('yPlXkCGyuUA=', 540, -1000, 1000),DecodeDecimal('yPlXkCGyuUA=', 540, -1000, 1000));
    question.num = 4;
    question.answers.length = 0;
    question.shortTextQuestion = "4.Complete the rules Fill in the blanks to complete the general rules.(5)";
    question.noChoice = false;
    choice = $('#idGap4_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Y53quAw3uCqdks53'));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap4_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('gwYG7aNybXc='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap4_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('2v+2QaTcm2I='));
    valuation[1] = unescape(DecodeString('+p8SjkLtYOE='));
    valuation[2] = unescape(DecodeString('j5IcLGdfW3w='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap4_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('2v+2QaTcm2I='));
    valuation[1] = unescape(DecodeString('+p8SjkLtYOE='));
    valuation[2] = unescape(DecodeString('j5IcLGdfW3w='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap4_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('2v+2QaTcm2I='));
    valuation[1] = unescape(DecodeString('+p8SjkLtYOE='));
    valuation[2] = unescape(DecodeString('j5IcLGdfW3w='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion5()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 4;
    var weight = DecodeNumber('NP03QmNz2wo=', 550, 0, 99999);
    var numOfAnswers = 8;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('jO8a1vvGp48=', 550, -1000, 1000),DecodeDecimal('nNeyR6mNLiA=', 550, -1000, 1000),DecodeDecimal('nNeyR6mNLiA=', 550, -1000, 1000));
    question.num = 5;
    question.answers.length = 0;
    question.shortTextQuestion = "5-6.Complete the rules Fill in the blanks to complete the general rules.(8)";
    question.noChoice = false;
    choice = $('#idGap5_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('aP2NAZwiwZJ7C3tr'));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap5_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('You1WC+TV+M='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap5_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('PS4dXIbTH0o='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap5_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(6);
    valuation[0] = unescape(DecodeString('uUwv8MeqBjA='));
    valuation[1] = unescape(DecodeString('ODr4mQW2BSQ='));
    valuation[2] = unescape(DecodeString('joLVkcyBfQk='));
    valuation[3] = unescape(DecodeString('P1+CxYowipo='));
    valuation[4] = unescape(DecodeString('zo1/B+E3/Ps='));
    valuation[5] = unescape(DecodeString('hBgnjNbqOiY='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap5_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(6);
    valuation[0] = unescape(DecodeString('uUwv8MeqBjA='));
    valuation[1] = unescape(DecodeString('ODr4mQW2BSQ='));
    valuation[2] = unescape(DecodeString('joLVkcyBfQk='));
    valuation[3] = unescape(DecodeString('P1+CxYowipo='));
    valuation[4] = unescape(DecodeString('zo1/B+E3/Ps='));
    valuation[5] = unescape(DecodeString('hBgnjNbqOiY='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap5_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(6);
    valuation[0] = unescape(DecodeString('uUwv8MeqBjA='));
    valuation[1] = unescape(DecodeString('ODr4mQW2BSQ='));
    valuation[2] = unescape(DecodeString('joLVkcyBfQk='));
    valuation[3] = unescape(DecodeString('P1+CxYowipo='));
    valuation[4] = unescape(DecodeString('zo1/B+E3/Ps='));
    valuation[5] = unescape(DecodeString('hBgnjNbqOiY='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap5_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(6);
    valuation[0] = unescape(DecodeString('uUwv8MeqBjA='));
    valuation[1] = unescape(DecodeString('ODr4mQW2BSQ='));
    valuation[2] = unescape(DecodeString('joLVkcyBfQk='));
    valuation[3] = unescape(DecodeString('P1+CxYowipo='));
    valuation[4] = unescape(DecodeString('zo1/B+E3/Ps='));
    valuation[5] = unescape(DecodeString('hBgnjNbqOiY='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap5_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(6);
    valuation[0] = unescape(DecodeString('uUwv8MeqBjA='));
    valuation[1] = unescape(DecodeString('ODr4mQW2BSQ='));
    valuation[2] = unescape(DecodeString('joLVkcyBfQk='));
    valuation[3] = unescape(DecodeString('P1+CxYowipo='));
    valuation[4] = unescape(DecodeString('zo1/B+E3/Ps='));
    valuation[5] = unescape(DecodeString('hBgnjNbqOiY='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    return question;

}
/* Code generated function */
function InitQuestion6()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 5;
    var weight = DecodeNumber('o21wGnMabGU=', 397, 0, 99999);
    var numOfAnswers = 7;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('rhHbE0PPrDU=', 397, -1000, 1000),DecodeDecimal('Ocv5s82ogiY=', 397, -1000, 1000),DecodeDecimal('Ocv5s82ogiY=', 397, -1000, 1000));
    question.num = 6;
    question.answers.length = 0;
    question.shortTextQuestion = "6.Complete the rules Fill in the blanks to complete the general rules.(6)";
    question.noChoice = false;
    choice = $('#idGap6_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('HYX74XWMQ0yzf1q0'));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap6_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('3mbKUcaumhu8LRA2'));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap6_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('PHFfndgk2WE='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap6_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('a0Aw+oeEd60='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap6_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('V3X4IZA6dzsz5sH0mMAH+w=='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap6_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('roHzUriz4/8='));
    valuation[1] = unescape(DecodeString('QHgnN5x6jkuBzuSG'));
    valuation[2] = unescape(DecodeString('V3X4IZA6dzsz5sH0mMAH+w=='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap6_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('O3NuPb5r01E='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    return question;

}
/* Code generated function */
function InitQuestion7()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 6;
    var weight = DecodeNumber('LFBp8CdsLq0=', 407, 0, 99999);
    var numOfAnswers = 3;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('FVXl/UTu2Lo=', 407, -1000, 1000),DecodeDecimal('yf/9gMTK20E=', 407, -1000, 1000),DecodeDecimal('yf/9gMTK20E=', 407, -1000, 1000));
    question.num = 7;
    question.answers.length = 0;
    question.shortTextQuestion = "7.Complete the rules Fill in the blanks to complete the general rules.(3)";
    question.noChoice = false;
    choice = $('#idGap7_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('l5n18ujtyY8='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap7_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('X7ULsYkIlNg='));
    valuation[1] = unescape(DecodeString('hBgnjNbqOiY='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap7_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('hBgnjNbqOiY='));
    valuation[1] = unescape(DecodeString('X7ULsYkIlNg='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    return question;

}
/* Code generated function */
function InitQuestion8()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 7;
    var weight = DecodeNumber('q+BXJfRGsfI=', 612, 0, 99999);
    var numOfAnswers = 17;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('o0gRo9M5t64=', 612, -1000, 1000),DecodeDecimal('H8A6o0U6eQ4=', 612, -1000, 1000),DecodeDecimal('H8A6o0U6eQ4=', 612, -1000, 1000));
    question.num = 8;
    question.answers.length = 0;
    question.shortTextQuestion = "Complete the sentences with the correct tense or structure. Past simple, Past continuous, Present perfect, Present perfect continuous, Used to and Question tags(16)";
    question.noChoice = false;
    choice = $('#idGap8_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('t0l7zDSXwW4='));
    valuation[1] = unescape(DecodeString('Kw4CAXGnN+ZpnG8b'));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap8_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('Apepd/Msd58='));
    valuation[1] = unescape(DecodeString('pVRAkFq1YlY='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap8_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Ovv32zKQSDQZw6Vd3S7GQ3kjIbGZdV7K'));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap8_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('tUBU7yDLuC3WeO88'));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap8_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('E1zFeCuFo1tqXNGl'));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap8_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('pVRAkFq1YlY='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap8_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('joLVkcyBfQk='));
    valuation[1] = unescape(DecodeString('P1+CxYowipo='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap8_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('psPBcqLZtGibzxYwagKh9A=='));
    valuation[1] = unescape(DecodeString('pFxskUm/pRMWOYx0'));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap8_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('nBOh+h50svFl9lvL4b9FYg=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap8_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0S0hYThKOlw='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap8_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('uUwv8MeqBjA='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap8_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('izulalRHjd/lILhtyl3SIQCi9bA='));
    valuation[1] = unescape(DecodeString('n0BzVcSP8YnuVAqfoLFveTtABYc='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap8_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('fd6qiXXuVW7OfI4A'));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap8_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('K99exTVHA4dY/mrD'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap8_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('5MUtBmngzv9NAU0e'));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap8_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('r1ktSeEdfsw='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap8_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('1SjVxbsFwbNy3sXn'));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    return question;

}
/* Code generated function */
function InitQuestion9()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 8;
    var weight = DecodeNumber('MSAFgc4pdjc=', 981, 0, 99999);
    var numOfAnswers = 39;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('1cNdplT837o=', 981, -1000, 1000),DecodeDecimal('7j+9NisjDCI=', 981, -1000, 1000),DecodeDecimal('7j+9NisjDCI=', 981, -1000, 1000));
    question.num = 9;
    question.answers.length = 0;
    question.shortTextQuestion = "A Busy Saturday Morning(38)";
    question.noChoice = false;
    choice = $('#idGap9_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('N87aeM7vf9k='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap9_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('hFidXJB9t3g='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap9_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('45/yUWiQRkw='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap9_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('mg6DXtBMZl0='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap9_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('e6FLR9SrP0Y='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap9_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('UrPGPIf/h+Y='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap9_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('fIcvOZ4jkGI='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap9_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('MUwORyfWaRc='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap9_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('5Bhfw6hY5IzLchgDZABpWQ=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap9_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('LoEEQRSLBI0='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap9_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('yAimGQExnVw='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap9_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('bacnYKZCX6u3PImh6fZTuw=='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap9_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('2tmW8OwvY7dLxFBr'));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap9_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('W4dudHIEKaMtDyJ7'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap9_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('oF8x34Qts9s='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap9_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('9rs9+iWv+L/vZ+wvBf7RKw=='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap9_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('i2PK9UdRPVs='));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap9_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('/Ys1lq99jUNXycE2'));
    valuation[1] = unescape(DecodeString('8tM2VW2X/mDwT1Ei0KwL1g=='));
    valuation[2] = unescape(DecodeString('g54aCojstiM='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap9_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('uQlmA6Huven8Wo+G'));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap9_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0ARIvVtr2iGt/JJnUMVecQ=='));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap9_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('TxLMHaeal1vfdEpx'));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap9_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('P1+CxYowipo='));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap9_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('K1veC3lowtI='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap9_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('lH08v5fQwyQ='));
    var answer23 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer23);
    choice = $('#idGap9_24').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('jofVZRccXgw='));
    var answer24 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer24);
    choice = $('#idGap9_25').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('VgHWusFkE8Y='));
    var answer25 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer25);
    choice = $('#idGap9_26').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('+kJvFKwrByA='));
    var answer26 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer26);
    choice = $('#idGap9_27').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Ffk+hwLwGjh8tmBflDdbpg=='));
    var answer27 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer27);
    choice = $('#idGap9_28').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0JoO0csrSrA='));
    var answer28 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer28);
    choice = $('#idGap9_29').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('D9V7Jn73HjY='));
    var answer29 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer29);
    choice = $('#idGap9_30').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('iWCKLWLPKDs='));
    var answer30 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer30);
    choice = $('#idGap9_31').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(3);
    valuation[0] = unescape(DecodeString('qinv0dDDHSs='));
    valuation[1] = unescape(DecodeString('wpU6R/zalGY='));
    valuation[2] = unescape(DecodeString('/m0mXeTUqro='));
    var answer31 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer31);
    choice = $('#idGap9_32').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('+pksT3TBCLY='));
    var answer32 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer32);
    choice = $('#idGap9_33').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('S8pFGDTJrPx6YwD0'));
    valuation[1] = unescape(DecodeString('dwCzzVQkOyk='));
    var answer33 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer33);
    choice = $('#idGap9_34').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ePf27KGu4AA='));
    var answer34 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer34);
    choice = $('#idGap9_35').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('1Tv8yZbThuF1gc+B'));
    var answer35 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer35);
    choice = $('#idGap9_36').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('cl2WAf5xE1Q='));
    var answer36 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer36);
    choice = $('#idGap9_37').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Apepd/Msd58='));
    var answer37 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer37);
    choice = $('#idGap9_38').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('UL+BcBarO/lx+9/n'));
    valuation[1] = unescape(DecodeString('eOzZ6nMg+/4='));
    var answer38 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer38);
    return question;

}
/* Code generated function */
function InitQuestion10()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 9;
    var weight = DecodeNumber('0D4qB3hTrOw=', 349, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('k0mrHn8AIw0=', 349, -1000, 1000),DecodeDecimal('vPCiaVjHSC8=', 349, -1000, 1000),DecodeDecimal('vPCiaVjHSC8=', 349, -1000, 1000));
    question.num = 10;
    question.answers.length = 0;
    question.shortTextQuestion = "Write a short text  about your scool career. Use Past Simple and Continuous, Present Perfect Simple and Continuous, Used ToMy Schhol Career (4)";
    var comment = $('#comment' + questionIndex).val();
    var answer = new Answer(0,0,1,0,comment);
    question.answers.push(answer);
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
/* Code generated function */
function ClearQuestion3()
{
    ClearFillTheGap(3,0);
    ClearFillTheGap(3,1);
    ClearFillTheGap(3,2);
    ClearFillTheGap(3,3);
    ClearFillTheGap(3,4);
    ClearFillTheGap(3,5);

}
/* Code generated function */
function ClearQuestion4()
{
    ClearFillTheGap(4,0);
    ClearFillTheGap(4,1);
    ClearFillTheGap(4,2);
    ClearFillTheGap(4,3);
    ClearFillTheGap(4,4);

}
/* Code generated function */
function ClearQuestion5()
{
    ClearFillTheGap(5,0);
    ClearFillTheGap(5,1);
    ClearFillTheGap(5,2);
    ClearFillTheGap(5,3);
    ClearFillTheGap(5,4);
    ClearFillTheGap(5,5);
    ClearFillTheGap(5,6);
    ClearFillTheGap(5,7);

}
/* Code generated function */
function ClearQuestion6()
{
    ClearFillTheGap(6,0);
    ClearFillTheGap(6,1);
    ClearFillTheGap(6,2);
    ClearFillTheGap(6,3);
    ClearFillTheGap(6,4);
    ClearFillTheGap(6,5);
    ClearFillTheGap(6,6);

}
/* Code generated function */
function ClearQuestion7()
{
    ClearFillTheGap(7,0);
    ClearFillTheGap(7,1);
    ClearFillTheGap(7,2);

}
/* Code generated function */
function ClearQuestion8()
{
    ClearFillTheGap(8,0);
    ClearFillTheGap(8,1);
    ClearFillTheGap(8,2);
    ClearFillTheGap(8,3);
    ClearFillTheGap(8,4);
    ClearFillTheGap(8,5);
    ClearFillTheGap(8,6);
    ClearFillTheGap(8,7);
    ClearFillTheGap(8,8);
    ClearFillTheGap(8,9);
    ClearFillTheGap(8,10);
    ClearFillTheGap(8,11);
    ClearFillTheGap(8,12);
    ClearFillTheGap(8,13);
    ClearFillTheGap(8,14);
    ClearFillTheGap(8,15);
    ClearFillTheGap(8,16);

}
/* Code generated function */
function ClearQuestion9()
{
    ClearFillTheGap(9,0);
    ClearFillTheGap(9,1);
    ClearFillTheGap(9,2);
    ClearFillTheGap(9,3);
    ClearFillTheGap(9,4);
    ClearFillTheGap(9,5);
    ClearFillTheGap(9,6);
    ClearFillTheGap(9,7);
    ClearFillTheGap(9,8);
    ClearFillTheGap(9,9);
    ClearFillTheGap(9,10);
    ClearFillTheGap(9,11);
    ClearFillTheGap(9,12);
    ClearFillTheGap(9,13);
    ClearFillTheGap(9,14);
    ClearFillTheGap(9,15);
    ClearFillTheGap(9,16);
    ClearFillTheGap(9,17);
    ClearFillTheGap(9,18);
    ClearFillTheGap(9,19);
    ClearFillTheGap(9,20);
    ClearFillTheGap(9,21);
    ClearFillTheGap(9,22);
    ClearFillTheGap(9,23);
    ClearFillTheGap(9,24);
    ClearFillTheGap(9,25);
    ClearFillTheGap(9,26);
    ClearFillTheGap(9,27);
    ClearFillTheGap(9,28);
    ClearFillTheGap(9,29);
    ClearFillTheGap(9,30);
    ClearFillTheGap(9,31);
    ClearFillTheGap(9,32);
    ClearFillTheGap(9,33);
    ClearFillTheGap(9,34);
    ClearFillTheGap(9,35);
    ClearFillTheGap(9,36);
    ClearFillTheGap(9,37);
    ClearFillTheGap(9,38);

}
/* Code generated function */
function ClearQuestion10()
{
    const questionIndex = 9;
    ClearOpenAns(questionIndex);

}






