//
function script21284(): void {
    var int1 = enum_getvalue(0, 3, 2252 as cs2enum, int0);
    if ((int1 == -1 as quest)) {
        stack(-1);
        return;
    };
    stack(1613984);
    stack(int1);
    DB_FIND(0);
    stack(dbrow_findnext());
    return;
}