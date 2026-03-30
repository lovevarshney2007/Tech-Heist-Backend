export const initSockets = (io) => {
    io.on('connection', (socket) => {
        console.log(`🟢 Hacker connected: ${socket.id}`);

        socket.on('join_team', (teamId) => {
            socket.join(teamId);
            console.log(`Agent ${socket.id} joined team: ${teamId}`);
        });

        // Admin can trigger this to force all screens to change
        socket.on('admin_start_next_level', (data) => {
            io.emit('force_level_change', data); // Broadcasts to everyone
        });

        socket.on('disconnect', () => {
            console.log(`🔴 Hacker disconnected: ${socket.id}`);
        });
    });
};