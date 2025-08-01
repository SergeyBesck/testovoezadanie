$(document).ready(function () {
    let answers = [];
    let months = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
    let season = ["winter", "spring", "summer", "autumn"];
    let row = "";
    let selectedMonths = [];
    let selected = 0;

    function getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    let numberLines = getRandomInt(3, 5);
    
    for(let i = 0; i < numberLines; i++){
        row += "<tr>";
        let month = getRandomInt(0, 11);
        while(selectedMonths.includes(month)){
            month = getRandomInt(0, 11);
        }
        selectedMonths[i] = month;
        row += '<td><div class="name-month">'+months[month]+'</div></td>';
        for(let y = 0; y < 4; y++){
            let radioId = `${season[y]}-${i}`;
            row += `<td><div class="cell"><input type="radio" name="month-${i}" id="${radioId}"></div></td>`;
        }
        row += "</tr>";
    }

    $(".simulator-body").html(row);

    $(".cell").click(function(){
        let radio = $(this).find('input[type=radio]');
        if(!radio.prop("checked")){
            radio.prop("checked", true);
            let row = $(this).closest("tr");
            row.find('.cell').each(function(){
                $(this).css({
                    "background-image": "none",
                });
            });
            $(this).css({
                "background-image": "url(src/tick.svg)",
                "background-repeat": "no-repeat",
                "background-position": "center"
            });
            if(selected != numberLines){
                selected++;
            }
            let id = radio.attr("id");
            let parts = id.split("-");
            let rowIndex = parseInt(parts[1]);
            let yIndex = parseInt(parts[2]);
            answers[rowIndex] = parts[0] + "|" + $(this).closest("tr").find(".name-month").html();
        }
        if(selected == numberLines){
            $(".button-answer").removeAttr("hidden", "hidden");
        }
    })

    $(".button-answer").click(function(){
        let months = {"январь": "winter", "февраль": "winter", "март":"spring",
                    "апрель": "spring", "май": "spring", "июнь": "summer",
                    "июль": "summer", "август": "summer", "сентябрь": "autumn",
                    "октябрь": "autumn", "ноябрь": "autumn", "декабрь": "winter"};
        let correctAnswer = 0;
        for(let i = 0 ; i < answers.length ; i++){
            let check = answers[i].split("|");
            if(check[0] == months[check[1]]){
                correctAnswer++;
            }
        }
        console.log(correctAnswer + " из " + numberLines);
    })
});