const users = [
    { id: 1, name: 'Олександр', age: 25 },
    { id: 2, name: 'Марія', age: 30 },
    { id: 3, name: 'Андрій', age: 22 }
];





export const getUsers =(req, res) => {
    res.render('users/index.pug', {users});
};

export const createUser = (req, res) => {
    res.send('Post user route');
};


export const getUserById = (req, res) => {
    const userId = Number(req.params.userId);

    const user = users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).send('User not found');
    }

    res.render('users/show.pug', { user });
};


export const updateUser = (req, res) => {
    const userId = req.params.userId;
    res.send(`Put user by ID route: ${userId}`);
};

export const deleteUser = (req, res) => {
    const userId = req.params.userId;
    res.send(`Delete user by ID route: ${userId}`);
}

