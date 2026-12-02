//
function script473(int0: number, int1: number, int2: number): number {
    stack(1601536);
    stack(int0);
    DB_FIND(0);
    var int1 = dbrow_findnext();
    if ((int1 != -1)) {
        return int1;
    };
    script3811();
    return;
}