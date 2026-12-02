//
function script21372(): void {
    stack(int1);
    script21379();
    if (BRANCH_EQUALS(0)) {
        return;
    };
    script3811();
    var int2 = [];
    var int3 = dbrow_getfield(int2, 1601568, varbitclient_14888);
    var int4 = script17431(int3, 2);
    SOUND_VORBIS_VOLUME(56682 as vorbis, 1, 0, 120);
    stack(int2);
    stack(int3);
    stack(varbitclient_14888);
    stack(int4);
    script10091(int0);
    if (BRANCH_NOT(2)) {
        return;
    };
    var int5 = varbitclient_14890;
    varbitclient_14890 = int0;
    stack(int1);
    script19645();
    var int6 = [];
    if ((int6 != -1)) {
        if (((int6 != varclient_8559) || (varbitclient_14894 >= DB_GETFIELDCOUNT(int6, 1609872)))) {
            varbitclient_14894 = script19840(int6);
        };
    };
    stack(varbitclient_14888);
    stack(int4);
    stack(int0);
    stack(int1);
    script21427();
    stack(varbitclient_14888);
    stack(int4);
    stack(varbitclient_14890);
    stack(int5);
    script21373();
    return;
}