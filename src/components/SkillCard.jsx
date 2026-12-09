
import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SkillCard({ nama, level }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{nama}</CardTitle>
        <Badge>{level}</Badge>
      </CardHeader>
    </Card>
  );
}
