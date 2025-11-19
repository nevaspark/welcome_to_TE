import React, { Component, PureComponent, memo } from 'react';

type IUser = {
    name: string
    age: number
}

type IProps = {
    user: IUser
}

// functional component
const FirstComponent = memo(({ name, age }: IUser) => (
    <div>
        my name is {name}, my age is {age}
    </div>
));

// functional component
// Этот компонент является необязательным для выполнения задания, но продемонстрирует глубину знаний в React.
const SecondComponent = memo(({ user }: IProps) => {
    const { name, age } = user;
    return (
        <div>
            my name is {name}, my age is {age}
        </div>
    );
}, (prevProps, nextProps) => prevProps.user.name === nextProps.user.name && prevProps.user.age === nextProps.user.age);

// class component
class ThirdComponent extends PureComponent<IUser> {
    render() {
        return (
            <div>
                my name is {this.props.name}, my age is {this.props.age}
            </div>
        )
    }
}

// class component
class FourthComponent extends Component<IProps> {
    shouldComponentUpdate(nextProps: IProps) {
        const prev = this.props.user;
        const next = nextProps.user;

        return prev.name !== next.name || prev.age !== next.age;
    }

    render() {
        return (
            <div>
                my name is {this.props.user.name}, my age is {this.props.user.age}
            </div>
        )
    }
}