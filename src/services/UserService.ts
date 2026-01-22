//import { read, write } from '../utils/sensorFile.js';
import { AppError } from '../errors/AppError.js';
import { appDataSource } from '../datasource/datasource.js';
import User from '../entity/User.js';

class UserService {
    private fileName = 'user.json';
    private usersMemoria: User[] = []
    private userRepository = appDataSource.getRepository(User)


    public async getAllUsers(): Promise<User[]> {
        return await this.userRepository.find();
    }

    public async addUser(body: unknown): Promise<User> {

        const {  firstName, lastName } = body as User;

        // validations 
        if(!firstName || !lastName) {
            throw new Error("Missing required user fields");
        }
        const userExiste = await this.userRepository.findOne({ where: { firstName } })
        if(userExiste) {
            throw new AppError(400, "Usuário já cadastrado!");
        }
        const novoUser = await this.userRepository.create({
            firstName,
            lastName
        })
        await this.userRepository.save(novoUser);
        return novoUser;
    }

    public async updateUser(firstName: string, body: User) {

        // Recupera
        const userExiste = await this.userRepository.findOneBy({ firstName })  
        
        if(!userExiste) {
            throw new AppError(400, "Usuário não foi encontrado!");
        }

        const update = await this.userRepository.create(body);
        const userUpdate = await this.userRepository.merge(userExiste, update);

    }

    public async deleteUser(firstName: string) {

        const user = await this.userRepository.findOneBy({ firstName});

        if (!user) {
            throw new AppError(400, "Usuário não encontrado");
        }

        await this.userRepository.remove(user);


    }
}

export default UserService;