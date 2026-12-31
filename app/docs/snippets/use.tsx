import { Card, Switch } from "refract-ui";

export default function Room() {
  return (
    <Card heading="Bedroom" description="20° and fresh air" className="w-72">
      <Switch defaultChecked>Heating</Switch>
    </Card>
  );
}
