//
function script21644(): void {
    var string0 = TOSTRING_LOCALISED(script1432(), 1);
    var string1 = TOSTRING_LOCALISED(script4708(), 1);
    var string2 = script8019(0);
    var string3 = `<col=F0BE79>Total XP: </col><col=FFFFFF>${string2}</col>`;
    IF_SETTEXT(string0, comp(1656, 10));  // account_summary:combat_level
    IF_SETTEXT(string1, comp(1656, 25));  // account_summary:total_level
    IF_SETTEXT(string3, comp(1656, 27));  // account_summary:total_xp
    stack(108527624);
    stack(108527625);
    stack(108527626);
    stack(-1);
    script21645();
    stack(108527639);
    stack(108527640);
    stack(108527641);
    stack(-1);
    script21645();
    return;
}