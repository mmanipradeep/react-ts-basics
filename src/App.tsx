import CourseGoal from './components/CourceGoal.tsx';

export default function App() {
  return (
    <main>
      <CourseGoal
        title='Learn React + Type Script'
        description='Learn from scratch how to use React with Type Script'
      >
        <p>This is a description of the course goal.</p>
      </CourseGoal>
    </main>
  );
}
