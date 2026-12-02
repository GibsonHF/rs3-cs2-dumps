//
function script21584(): void {
    if ((STRING_LENGTH(string0) > 0)) {
        var string0 = strconcat(string0, "<br><br>");
    };
    if ((script14602(int0) == 0)) {
        string0 = strconcat(string0, `Offering this to the Monolith at the Archaeology campus will unlock the '${dbrow_getfield(int0, 385040, 0)}' relic power.<br><br>Power: ${script14610(int0)}`);
    } else {
        string0 = strconcat(string0, `<col=FFCB05>Relic power unlocked!</col><br><br>Power: ${script14610(int0)}`);
    };
    stack(string0);
    return;
}