import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchJokes } from "../api/fetchData";
import { Card, Col, Row, Spin, Typography } from "antd";

const { Text } = Typography;

export default function Page4() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["jokes"],
        queryFn: fetchJokes,
    });

    if (isLoading) return <Spin tip="Загрузка шуток..." style={{ margin: 50 }} />;
    if (error) return <div>Ошибка!</div>;

    return (
        <Row gutter={[16, 16]} style={{ padding: 20 }}>
            {data.map((j) => (
                <Col xs={24} sm={12} md={8} key={j.id}>
                    <Card hoverable style={{ borderRadius: 10, backgroundColor: "#fff9c4" }}>
                        <Text strong>{j.setup}</Text>
                        <br />
                        <Text>{j.punchline}</Text>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}
