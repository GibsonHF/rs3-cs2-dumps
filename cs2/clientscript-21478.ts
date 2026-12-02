//
function script21478(): void {
    if ((quest_getparam(int0, 7833) == 2)) {
        stack("Voice-Acted:");
        stack("This quest is fully voice-acted and features atmospheric music and effects. We suggest you keep your sound on to get the most out of it.");
        return;
    };
    if ((quest_getparam(int0, 7833) == 1)) {
        stack("Voice-Acted:");
        stack("This quest is partially voice-acted. We suggest you keep your sound on to get the most out of it.");
        return;
    };
    if ((quest_getparam(int0, 7833) == 3)) {
        stack("Music:");
        stack("This quest focuses on music. We suggest you keep your sound effects and music on to get the most out of it.");
        return;
    };
    stack("");
    stack("");
    return;
}