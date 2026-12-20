import angularLogo from '@/assets/technologien/angular.svg';
import awsLogo from '@/assets/technologien/aws.svg';
import dockerLogo from '@/assets/technologien/docker.svg';
import flutterLogo from '@/assets/technologien/flutter.svg';
import gitLogo from '@/assets/technologien/git.svg';
import javaLogo from '@/assets/technologien/java.svg';
import kotlinLogo from '@/assets/technologien/kotlin.svg';
import nodejsLogo from '@/assets/technologien/nodejs.svg';
import postgresqlLogo from '@/assets/technologien/postgresql.svg';
import pythonLogo from '@/assets/technologien/python.svg';
import reactLogo from '@/assets/technologien/react.svg';
import springLogo from '@/assets/technologien/spring.svg';
import typescriptLogo from '@/assets/technologien/typescript.svg';
import vueLogo from '@/assets/technologien/vue.svg';
import figmaLogo from '@/assets/technologien/figma.svg';

const technologieLogos = new Map<string, string>([
    ['Angular', angularLogo],
    ['AWS', awsLogo],
    ['Docker', dockerLogo],
    ['Flutter', flutterLogo],
    ['Git', gitLogo],
    ['Java', javaLogo],
    ['Kotlin', kotlinLogo],
    ['Node.js', nodejsLogo],
    ['PostgreSQL', postgresqlLogo],
    ['Python', pythonLogo],
    ['React', reactLogo],
    ['Spring Boot', springLogo],
    ['TypeScript', typescriptLogo],
    ['Vue', vueLogo],
    ['Figma', figmaLogo]
]);

export function TechnologieIcon({ name }: { name: string }) {

    const logo = technologieLogos.get(name);

    if (!logo) {
        return null;
    }

    return (
        <img
            src={logo}
            alt=""
            className="size-4 shrink-0 object-contain"
        />
    );
}