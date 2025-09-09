$(document).ready(function () {
    $('#MenuBar').click(function () {
        $('#SideBar').css("right" , "0");
    });
});

$(document).ready(function () {
    $('#CloseSideBar').click(function () {
        $('#SideBar').css("right" , "-350px");
    });
});

