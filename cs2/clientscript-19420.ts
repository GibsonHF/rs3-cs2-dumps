//
function script19420(): void {
    CC_DELETEALL(comp(1495, 96));
    CC_DELETEALL(comp(1495, 97));
    IF_SETSCROLLSIZE(0, 0, comp(1495, 97));
    var int0 = 0;
    var int1 = 0;
    var string0 = "";
    if ((varplayer_12602 != -1 as dbrow)) {
        int0 = dbrow_getfield(varplayer_12602, 1425424, 0);
        int1 = dbrow_getfield(varplayer_12602, 1425728, 0);
        if (((int1 == 1) && (DB_GETFIELDCOUNT(varplayer_12602, 1425824) > 0))) {
            string0 = dbrow_getfield(varplayer_12602, 1425824, 0);
            string0 = strconcat("Additional Requirement<br>", string0);
        };
    };
    var string1 = "You are purchasing this item as a gift.<br>This purchase cannot be refunded or claimed for yourself.<br><br>You will receive a gift box that can be traded with another player to gift them the contents.";
    if ((int0 != 8)) {
        string1 = strconcat(string1, "<br><br>The receiving player must not already own any of the contents.");
    };
    var int2 = script20491(2100);
    var int3 = script15891(string1, IF_GETWIDTH(comp(1495, 97)), int2, 0);
    script2995(97976417, IF_GETNEXTSUBID(comp(1495, 97)), 0, 0, 0, 0, 0, int3, 1, 0, 2100, string1);
    if (((int1 == 1) && (STRING_LENGTH(string0) > 0))) {
        stack(int3);
        int3 = script20854(int2, 36219, string0, 97976417);
    };
    var string2 = "As you're a member, this item is 10% cheaper for you! We've already added that discount to the price.";
    var int4 = 12978;
    if ((PLAYERMEMBER() == false)) {
        string2 = "If you were a member, this item would be 10% cheaper for you!";
        int4 = 12979;
    };
    stack(int3);
    int3 = script20854(int2, int4, string2, 97976417);
    if ((int3 > IF_GETHEIGHT(comp(1495, 97)))) {
        IF_SETSCROLLSIZE(0, int3, comp(1495, 97));
        script7791(97976416, 97976417);
    };
    return;
}