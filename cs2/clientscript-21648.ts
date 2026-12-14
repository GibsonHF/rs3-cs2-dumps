//
function script21648(): void {
    var int0 = -1;
    var int1 = 0;
    var int2 = STRINGWIDTH(IF_GETTEXT(comp(1656, 37)), IF_GETFONTMETRICS(comp(1656, 37)));  // account_summary:cheevo
    if ((int2 > STRINGWIDTH("1111/1,111", IF_GETFONTMETRICS(comp(1656, 37))))) {  // account_summary:cheevo
        int1 = -3;
        int0 = -4;
    };
    IF_SETPOSITION(int1, IF_GETY(comp(1656, 36)), 0, 0, comp(1656, 36));  // account_summary:cheevo_icon
    stack(108527651);
    stack(108527652);
    stack(108527653);
    stack(int0);
    script21645();
    return;
}