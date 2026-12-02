//
function script21574(): void {
    if ((int0 == 1)) {
        return;
    };
    var int1 = comp(1218, 2);  // skillguide:skill_list_wrapper
    var string0 = IF_GETTEXT(int1);
    if ((int0 == 3)) {
        string0 = "";
    } else if (((int0 == 4) && (STRING_LENGTH(string0) < 2))) {
        string0 = "";
    };
    if ((strcmp(IF_GETTEXT(int1), string0) != 0)) {
        IF_SETTEXT(string0, comp(1218, 2));  // skillguide:skill_list_wrapper
    };
    if ((strcmp(string0, varclient_8607) == 0)) {
        return;
    };
    varclient_8607 = string0;
    varclient_8421 = 79822850;
    varclient_8422 = -1;
    if ((varclient_1754 == 0)) {
        script21573();
        if (BRANCH_EQUALS(0)) {
            script21567();
            return;
        };
    };
    script21569();
    script5691(varclient_1753);
    return;
}